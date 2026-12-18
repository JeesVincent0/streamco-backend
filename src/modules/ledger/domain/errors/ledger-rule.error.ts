/**
 * A broken ledger rule, such as debits not equal to credits.
 * The ledger is only called by our own code, never straight from a request,
 * so this is a bug, and it reaches the client as a 500 on purpose.
 */
export class LedgerRuleError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LedgerRuleError';
  }
}
