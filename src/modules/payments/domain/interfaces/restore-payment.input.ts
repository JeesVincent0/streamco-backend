import { Amount } from '../value-objects';
import { PaymentGateway, PaymentStatus } from '../enums';

export interface RestorePaymentProps {
  id: string;
  userId: string;
  amount: Amount;
  paymentGateway: PaymentGateway;
  status: PaymentStatus;
  gatewayOrderId?: string;
  gatewayPaymentId?: string;
  createdAt: Date;
  updatedAt: Date;
}
