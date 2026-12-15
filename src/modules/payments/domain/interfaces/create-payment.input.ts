import { PaymentGateway } from '../enums';
import { Amount } from '../value-objects';

export interface CreatePaymentProps {
  userId: string;
  amount: Amount;
  paymentGateway: PaymentGateway;
}
