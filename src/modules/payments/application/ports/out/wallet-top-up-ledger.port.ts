import { PaymentGateway } from '../../../domain/enums';

export interface IRecordTopUpInLedgerInput {
  paymentId: string;
  userId: string;
  /** In paisa */
  amount: number;
  gateway: PaymentGateway;
}

/**
 * Declared by payments, implemented and exported by the ledger module.
 * Safe to call more than once for the same payment: it is recorded once.
 */
export interface IWalletTopUpLedgerPort {
  recordTopUp(input: IRecordTopUpInLedgerInput): Promise<void>;
}
