import {
  LedgerEntryDocument,
  LedgerAccountDocument,
  LedgerTransactionDocument,
} from '../schema';
import {
  LedgerEntry,
  LedgerAccount,
  LedgerTransaction,
} from '../../domain/entity';
import { LedgerAmount } from '../../domain/value-objects';

export class LedgerMapper {
  static accountToPersistence(account: LedgerAccount) {
    return {
      id: account.id,
      code: account.code,
      type: account.type,
      ownerType: account.ownerType,
      ownerId: account.ownerId,
      name: account.name,
      currency: account.currency,
      createdAt: account.createdAt,
    };
  }

  static accountToDomain(doc: LedgerAccountDocument): LedgerAccount {
    return LedgerAccount.restore({
      id: doc.id,
      code: doc.code,
      type: doc.type,
      ownerType: doc.ownerType,
      ownerId: doc.ownerId ?? undefined,
      name: doc.name,
      currency: doc.currency,
      createdAt: doc.createdAt,
    });
  }

  /** The transaction document; its entries go to their own collection. */
  static transactionToPersistence(transaction: LedgerTransaction) {
    return {
      id: transaction.id,
      type: transaction.type,
      idempotencyKey: transaction.idempotencyKey,
      reference: {
        type: transaction.reference.type,
        id: transaction.reference.id,
      },
      description: transaction.description,
      status: transaction.status,
      totalAmount: transaction.totalAmount,
      createdAt: transaction.createdAt,
    };
  }

  /** Rebuilt without entries: the repository does not load them. */
  static transactionToDomain(
    doc: LedgerTransactionDocument,
  ): LedgerTransaction {
    return LedgerTransaction.restore({
      id: doc.id,
      type: doc.type,
      idempotencyKey: doc.idempotencyKey,
      reference: { type: doc.reference.type, id: doc.reference.id },
      description: doc.description ?? undefined,
      status: doc.status,
      totalAmount: doc.totalAmount,
      entries: [],
      createdAt: doc.createdAt,
      postedAt: doc.postedAt ?? undefined,
    });
  }

  static entryToPersistence(entry: LedgerEntry) {
    return {
      id: entry.id,
      transactionId: entry.transactionId,
      accountId: entry.accountId,
      direction: entry.direction,
      amount: entry.amount.getValue(),
      createdAt: entry.createdAt,
    };
  }

  static entryToDomain(doc: LedgerEntryDocument): LedgerEntry {
    return LedgerEntry.restore({
      id: doc.id,
      transactionId: doc.transactionId,
      accountId: doc.accountId,
      direction: doc.direction,
      amount: LedgerAmount.create(doc.amount),
      createdAt: doc.createdAt,
    });
  }
}
