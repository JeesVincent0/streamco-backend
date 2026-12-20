import { Model } from 'mongoose';
import { LedgerMapper } from '../mappers';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { LedgerEntryDocument, LedgerTransactionDocument } from '../schema';
import { LedgerEntry } from '../../domain/entity';
import { isDuplicateKeyError } from './mongo-duplicate-key';
import {
  LedgerEntryDirection,
  LedgerTransactionStatus,
} from '../../domain/enums';
import {
  ILedgerEntryRepo,
  ILedgerAccountTotals,
  ILedgerStatementLine,
  ILedgerStatementQuery,
} from '../../application/ports';

@Injectable()
export class LedgerEntryRepositoryMongooseImpl implements ILedgerEntryRepo {
  constructor(
    @InjectModel('LedgerEntry')
    private readonly _entryModel: Model<LedgerEntryDocument>,
  ) {}

  async saveMany(entries: readonly LedgerEntry[]): Promise<void> {
    if (entries.length === 0) return;

    try {
      // Insert-only: an entry whose ID is already saved is left as it is.
      await this._entryModel.bulkWrite(
        entries.map((entry) => ({
          updateOne: {
            filter: { id: entry.id },
            update: { $setOnInsert: LedgerMapper.entryToPersistence(entry) },
            upsert: true,
          },
        })),
        { ordered: false },
      );
    } catch (error) {
      // Another call saved the same entries at the same moment.
      if (!isDuplicateKeyError(error)) throw error;
    }
  }

  async totalsForAccount(accountId: string): Promise<ILedgerAccountTotals> {
    const rows = await this._entryModel.aggregate<{
      _id: LedgerEntryDirection;
      total: number;
    }>([
      { $match: { accountId } },
      // Count an entry only if its transaction is POSTED.
      {
        $lookup: {
          from: 'ledger_transactions',
          localField: 'transactionId',
          foreignField: 'id',
          pipeline: [
            { $match: { status: LedgerTransactionStatus.POSTED } },
            { $project: { _id: 1 } },
          ],
          as: 'posted',
        },
      },
      { $match: { 'posted.0': { $exists: true } } },
      { $group: { _id: '$direction', total: { $sum: '$amount' } } },
    ]);

    const total = (direction: LedgerEntryDirection) =>
      rows.find((row) => row._id === direction)?.total ?? 0;

    return {
      totalDebits: total(LedgerEntryDirection.DEBIT),
      totalCredits: total(LedgerEntryDirection.CREDIT),
    };
  }

  async findStatement(
    query: ILedgerStatementQuery,
  ): Promise<{ lines: ILedgerStatementLine[]; total: number }> {
    const { accountId, page, limit, sortBy, order, direction, type } = query;
    const sortDirection = order === 'asc' ? 1 : -1;

    const [result] = await this._entryModel.aggregate<{
      lines: (LedgerEntryDocument & {
        transaction: LedgerTransactionDocument;
      })[];
      count: { total: number }[];
    }>([
      { $match: { accountId, ...(direction && { direction }) } },
      {
        $lookup: {
          from: 'ledger_transactions',
          localField: 'transactionId',
          foreignField: 'id',
          pipeline: [
            {
              $match: {
                status: LedgerTransactionStatus.POSTED,
                ...(type && { type }),
              },
            },
          ],
          as: 'transaction',
        },
      },
      // Drops entries whose transaction is not POSTED or not of this type.
      { $unwind: '$transaction' },
      {
        $facet: {
          lines: [
            // `id` breaks ties, so a line never repeats between pages.
            { $sort: { [sortBy]: sortDirection, id: sortDirection } },
            { $skip: (page - 1) * limit },
            { $limit: limit },
          ],
          count: [{ $count: 'total' }],
        },
      },
    ]);

    return {
      lines: result.lines.map((doc) => ({
        entry: LedgerMapper.entryToDomain(doc),
        transaction: LedgerMapper.transactionToDomain(doc.transaction),
      })),
      total: result.count[0]?.total ?? 0,
    };
  }
}
