import { LedgerTransactionStatus } from '../../domain/enums';

export interface IPostLedgerTransactionOutput {
  transactionId: string;
  status: LedgerTransactionStatus;
  /** In paisa */
  totalAmount: number;
  /** True when this idempotency key was already posted, so nothing changed */
  alreadyPosted: boolean;
}
