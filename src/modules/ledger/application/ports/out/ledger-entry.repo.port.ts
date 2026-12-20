import { IGetLedgerAccountStatementInput } from '../../inputs';
import { LedgerEntry, LedgerTransaction } from '../../../domain/entity';

export interface ILedgerAccountTotals {
  /** In paisa */
  totalDebits: number;
  totalCredits: number;
}

export interface ILedgerStatementQuery extends Omit<
  IGetLedgerAccountStatementInput,
  'accountCode'
> {
  accountId: string;
}

export interface ILedgerStatementLine {
  entry: LedgerEntry;
  /** The entry's transaction, without its entries */
  transaction: LedgerTransaction;
}

export interface ILedgerEntryRepo {
  /** Saves entries that are not saved yet; already saved IDs are skipped. */
  saveMany(entries: readonly LedgerEntry[]): Promise<void>;

  /** Totals of the account's entries in POSTED transactions only. */
  totalsForAccount(accountId: string): Promise<ILedgerAccountTotals>;

  /**
   * One page of the account's entries in POSTED transactions only, and the
   * total that match the filters.
   */
  findStatement(
    query: ILedgerStatementQuery,
  ): Promise<{ lines: ILedgerStatementLine[]; total: number }>;
}
