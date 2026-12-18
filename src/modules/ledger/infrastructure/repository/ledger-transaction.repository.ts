import { Model } from 'mongoose';
import { LedgerMapper } from '../mappers';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { LedgerTransactionDocument } from '../schema';
import { LedgerTransaction } from '../../domain/entity';
import { isDuplicateKeyError } from './mongo-duplicate-key';
import { LedgerTransactionStatus } from '../../domain/enums';
import {
  ICreateIfMissingResult,
  ILedgerTransactionRepo,
} from '../../application/ports';

@Injectable()
export class LedgerTransactionRepositoryMongooseImpl implements ILedgerTransactionRepo {
  constructor(
    @InjectModel('LedgerTransaction')
    private readonly _transactionModel: Model<LedgerTransactionDocument>,
  ) {}

  async createIfMissing(
    transaction: LedgerTransaction,
  ): Promise<ICreateIfMissingResult<LedgerTransaction>> {
    const key = transaction.idempotencyKey;

    try {
      const result = await this._transactionModel.findOneAndUpdate(
        { idempotencyKey: key },
        { $setOnInsert: LedgerMapper.transactionToPersistence(transaction) },
        {
          upsert: true,
          returnDocument: 'after',
          includeResultMetadata: true,
          setDefaultsOnInsert: false,
        },
      );

      return {
        value: LedgerMapper.transactionToDomain(result.value!),
        created: !result.lastErrorObject?.updatedExisting,
      };
    } catch (error) {
      // The same key was inserted at the same moment by another call.
      if (!isDuplicateKeyError(error)) throw error;
      const existing = await this._transactionModel.findOne({
        idempotencyKey: key,
      });
      return {
        value: LedgerMapper.transactionToDomain(existing!),
        created: false,
      };
    }
  }

  async markPosted(transactionId: string): Promise<void> {
    await this._transactionModel.updateOne(
      { id: transactionId, status: LedgerTransactionStatus.PENDING },
      {
        $set: { status: LedgerTransactionStatus.POSTED, postedAt: new Date() },
      },
    );
  }
}
