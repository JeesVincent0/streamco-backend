import { LedgerEntry } from '../../../domain/entity';

export interface ILedgerAccountTotals {
  /** In paisa */
  totalDebits: number;
  totalCredits: number;
}

export interface ILedgerEntryRepo {
  /** Saves entries that are not saved yet; already saved IDs are skipped. */
  saveMany(entries: readonly LedgerEntry[]): Promise<void>;

  /** Totals of the account's entries in POSTED transactions only. */
  totalsForAccount(accountId: string): Promise<ILedgerAccountTotals>;
}
