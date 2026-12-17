import { Model } from 'mongoose';
import { WalletMapper } from '../mappers';
import { WalletDocument } from '../schema';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Wallet } from '../../domain/entity';
import { UniqueIdService } from '@/shared/domain';
import { IWalletRepo } from '../../application/ports';

/** MongoDB error code for a unique index conflict. */
const DUPLICATE_KEY = 11000;

@Injectable()
export class WalletRepositoryMongooseImpl implements IWalletRepo {
  constructor(
    @InjectModel('Wallet')
    private readonly _walletModel: Model<WalletDocument>,
  ) {}

  async findByUserId(userId: string): Promise<Wallet | null> {
    const doc = await this._walletModel.findOne({ userId });

    if (!doc) return null;

    return WalletMapper.toDomain(doc);
  }

  async creditOnce(
    userId: string,
    amount: number,
    paymentId: string,
  ): Promise<boolean> {
    try {
      return await this.applyCredit(userId, amount, paymentId, true);
    } catch (error) {
      if (!this.isDuplicateKey(error)) throw error;

      // The upsert tried to insert a second wallet for this user. Either this
      // payment is already in the list, or another first-time credit created
      // the wallet at the same moment. Try again on the existing wallet: it
      // adds the money only if this payment is still not in the list.
      return await this.applyCredit(userId, amount, paymentId, false);
    }
  }

  /**
   * One atomic update: it matches only if this payment ID is not in the list
   * yet. Two calls at the same moment: only one can match.
   */
  private async applyCredit(
    userId: string,
    amount: number,
    paymentId: string,
    upsert: boolean,
  ): Promise<boolean> {
    const now = new Date();

    const result = await this._walletModel.updateOne(
      { userId, creditedPaymentIds: { $ne: paymentId } },
      {
        $inc: { balance: amount },
        $push: { creditedPaymentIds: paymentId },
        $set: { updatedAt: now },
        $setOnInsert: { id: UniqueIdService.generate(), createdAt: now },
      },
      // Fields are set by the operators above, so no schema defaults.
      { upsert, setDefaultsOnInsert: false },
    );

    return result.modifiedCount === 1 || result.upsertedCount === 1;
  }

  private isDuplicateKey(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      (error as { code?: number }).code === DUPLICATE_KEY
    );
  }
}
