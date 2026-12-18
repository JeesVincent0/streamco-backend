import { Model } from 'mongoose';
import { LedgerMapper } from '../mappers';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { LedgerAccountDocument } from '../schema';
import { LedgerAccount } from '../../domain/entity';
import { isDuplicateKeyError } from './mongo-duplicate-key';
import {
  ILedgerAccountRepo,
  ICreateIfMissingResult,
} from '../../application/ports';

@Injectable()
export class LedgerAccountRepositoryMongooseImpl implements ILedgerAccountRepo {
  constructor(
    @InjectModel('LedgerAccount')
    private readonly _accountModel: Model<LedgerAccountDocument>,
  ) {}

  async findByCode(code: string): Promise<LedgerAccount | null> {
    const doc = await this._accountModel.findOne({ code });
    return doc ? LedgerMapper.accountToDomain(doc) : null;
  }

  async findByCodes(codes: string[]): Promise<LedgerAccount[]> {
    const docs = await this._accountModel.find({ code: { $in: codes } });
    return docs.map((doc) => LedgerMapper.accountToDomain(doc));
  }

  async createIfMissing(
    account: LedgerAccount,
  ): Promise<ICreateIfMissingResult<LedgerAccount>> {
    try {
      // $setOnInsert writes only when no account has this code yet; an
      // existing account is returned untouched.
      const result = await this._accountModel.findOneAndUpdate(
        { code: account.code },
        { $setOnInsert: LedgerMapper.accountToPersistence(account) },
        {
          upsert: true,
          returnDocument: 'after',
          includeResultMetadata: true,
          setDefaultsOnInsert: false,
        },
      );

      return {
        value: LedgerMapper.accountToDomain(result.value!),
        created: !result.lastErrorObject?.updatedExisting,
      };
    } catch (error) {
      // Two servers inserted the same code at the same moment: the other won.
      if (!isDuplicateKeyError(error)) throw error;
      const existing = await this._accountModel.findOne({ code: account.code });
      return { value: LedgerMapper.accountToDomain(existing!), created: false };
    }
  }
}
