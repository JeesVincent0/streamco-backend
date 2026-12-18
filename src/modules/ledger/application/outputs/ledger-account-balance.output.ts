export interface ILedgerAccountBalanceOutput {
  accountCode: string;
  accountName: string;
  currency: string;
  /** All amounts in paisa */
  totalDebits: number;
  totalCredits: number;
  /** totalCredits - totalDebits. A gateway account is negative: money came in from outside. */
  balance: number;
}
