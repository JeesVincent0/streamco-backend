import { PaymentGateway, PaymentStatus } from '../../domain/enums';

export interface ICreatePaymentOutput {
  id: string;
  /** In paisa */
  amount: number;
  paymentGateway: PaymentGateway;
  status: PaymentStatus;
  createdAt: Date;
}
