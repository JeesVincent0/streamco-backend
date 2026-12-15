import { PaymentGateway } from '../../domain/enums';

export interface ICreatePaymentInput {
  userId: string;
  /** In paisa */
  amount: number;
  paymentGateway: PaymentGateway;
}
