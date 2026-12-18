import { IPagination } from '@/shared/application/output';
import { PaymentGateway, PaymentStatus } from '../../domain/enums';

export interface ITransactionOutput {
  id: string;
  /** In paisa */
  amount: number;
  currency: string;
  paymentGateway: PaymentGateway;
  status: PaymentStatus;
  /** Razorpay payment ID or Stripe charge ID, null until the payment succeeds */
  gatewayPaymentId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITransactionHistoryOutput {
  transactions: ITransactionOutput[];
  pagination: IPagination;
}
