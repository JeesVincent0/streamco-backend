import { Payment } from '../../domain/entity';

export interface ICompletePaymentInput {
  payment: Payment;
  gatewayPaymentId: string;
  /** In paisa, when the gateway reported it. Checked against the payment. */
  paidAmount?: number;
  /** Who confirmed the payment, for logs: verify, webhook or expiry */
  source: string;
}
