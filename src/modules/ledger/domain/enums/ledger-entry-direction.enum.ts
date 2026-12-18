/**
 * Streamco's simple rule:
 * DEBIT  = money goes out of the account
 * CREDIT = money comes into the account
 */
export enum LedgerEntryDirection {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT',
}
