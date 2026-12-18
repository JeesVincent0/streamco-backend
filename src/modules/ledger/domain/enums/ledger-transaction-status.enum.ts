export enum LedgerTransactionStatus {
  /** Saved, entries may still be on their way */
  PENDING = 'PENDING',
  /** All entries saved; final and never changed again */
  POSTED = 'POSTED',
}
