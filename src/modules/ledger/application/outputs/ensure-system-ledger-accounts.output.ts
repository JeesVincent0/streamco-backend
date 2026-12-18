export interface IEnsureSystemLedgerAccountsOutput {
  /** Codes created by this run */
  created: string[];
  /** Codes that were already in the database and were left alone */
  existing: string[];
}
