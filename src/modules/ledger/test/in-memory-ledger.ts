import {
  ILedgerEntryRepo,
  ILedgerAccountRepo,
  ILedgerAccountTotals,
  ILedgerTransactionRepo,
  ICreateIfMissingResult,
} from '../application/ports';
import {
  LedgerEntry,
  LedgerAccount,
  LedgerTransaction,
} from '../domain/entity';
import { LedgerTransactionStatus } from '../domain/enums';

/**
 * In-memory repositories that follow the same rules as the Mongo ones
 * (unique code, unique idempotency key, insert-only entries), so a whole
 * flow can be run in a test without a database.
 */
export class InMemoryLedger {
  readonly accounts = new Map<string, LedgerAccount>();
  readonly transactions = new Map<string, LedgerTransaction>();
  readonly entries = new Map<string, LedgerEntry>();

  readonly accountRepo: ILedgerAccountRepo = {
    findByCode: (code) => Promise.resolve(this.accounts.get(code) ?? null),
    findByCodes: (codes) =>
      Promise.resolve(
        codes.flatMap((c) =>
          this.accounts.has(c) ? [this.accounts.get(c)!] : [],
        ),
      ),
    createIfMissing: (account) =>
      Promise.resolve(
        this.insertIfMissing(this.accounts, account.code, account),
      ),
  };

  readonly transactionRepo: ILedgerTransactionRepo = {
    createIfMissing: (tx) =>
      Promise.resolve(
        this.insertIfMissing(this.transactions, tx.idempotencyKey, tx),
      ),
    markPosted: (id) => {
      for (const [key, tx] of this.transactions) {
        if (tx.id === id && !tx.isPosted()) {
          this.transactions.set(
            key,
            LedgerTransaction.restore({
              id: tx.id,
              type: tx.type,
              idempotencyKey: tx.idempotencyKey,
              reference: tx.reference,
              status: LedgerTransactionStatus.POSTED,
              totalAmount: tx.totalAmount,
              entries: [],
              createdAt: tx.createdAt,
              postedAt: new Date(),
            }),
          );
        }
      }
      return Promise.resolve();
    },
  };

  readonly entryRepo: ILedgerEntryRepo = {
    saveMany: (entries) => {
      for (const entry of entries) {
        if (!this.entries.has(entry.id)) this.entries.set(entry.id, entry);
      }
      return Promise.resolve();
    },
    totalsForAccount: (accountId) => Promise.resolve(this.totals(accountId)),
  };

  private totals(accountId: string): ILedgerAccountTotals {
    const posted = new Set(
      [...this.transactions.values()]
        .filter((t) => t.isPosted())
        .map((t) => t.id),
    );
    let totalDebits = 0;
    let totalCredits = 0;
    for (const entry of this.entries.values()) {
      if (entry.accountId !== accountId || !posted.has(entry.transactionId))
        continue;
      if (entry.isDebit()) totalDebits += entry.amount.getValue();
      else totalCredits += entry.amount.getValue();
    }
    return { totalDebits, totalCredits };
  }

  private insertIfMissing<T>(
    map: Map<string, T>,
    key: string,
    value: T,
  ): ICreateIfMissingResult<T> {
    const existing = map.get(key);
    if (existing) return { value: existing, created: false };
    map.set(key, value);
    return { value, created: true };
  }
}
