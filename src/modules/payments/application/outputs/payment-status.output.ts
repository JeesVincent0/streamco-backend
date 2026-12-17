import { PaymentGateway, PaymentStatus } from '../../domain/enums';

export interface IPaymentStatusOutput {
  id: string;
  /** In paisa */
  amount: number;
  currency: string;
  paymentGateway: PaymentGateway;
  status: PaymentStatus;
}
