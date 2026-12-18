import { ICreateIfMissingResult } from './ledger-account.repo.port';
import { LedgerTransaction } from '../../../domain/entity';

export interface ILedgerTransactionRepo {
  /**
   * Inserts the transaction (without its entries) only if its idempotency
   * key is new, in one atomic step. Otherwise returns the stored one.
   */
  createIfMissing(
    transaction: LedgerTransaction,
  ): Promise<ICreateIfMissingResult<LedgerTransaction>>;

  markPosted(transactionId: string): Promise<void>;
}
