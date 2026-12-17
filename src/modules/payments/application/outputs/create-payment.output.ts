import { IGatewayCheckout } from '../ports/out';
import { PaymentGateway, PaymentStatus } from '../../domain/enums';

export interface ICreatePaymentOutput {
  id: string;
  /** In paisa */
  amount: number;
  currency: string;
  paymentGateway: PaymentGateway;
  status: PaymentStatus;
  /** Razorpay order ID or Stripe PaymentIntent ID */
  gatewayOrderId: string;
  /** Data the frontend passes to the gateway's checkout */
  checkout: IGatewayCheckout;
  expiresAt: Date;
  createdAt: Date;
}
