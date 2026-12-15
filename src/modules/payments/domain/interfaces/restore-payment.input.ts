import { Amount } from '../value-objects';
import { PaymentGateway, PaymentStatus } from '../enums';

export interface RestorePaymentProps {
  id: string;
  userId: string;
  amount: Amount;
  paymentGateway: PaymentGateway;
  status: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
}
