import { PaymentGateway } from '../../../domain/enums';

export interface ICreateGatewayOrderInput {
  /** Our own payment ID, sent to the gateway as the receipt / metadata */
  paymentId: string;
  /** In paisa */
  amount: number;
  currency: string;
}

/** What the frontend needs to open the gateway's checkout. */
export interface IGatewayCheckout {
  /** Razorpay: public key ID */
  keyId?: string;
  /** Stripe: PaymentIntent client secret */
  clientSecret?: string;
  /** Stripe: publishable key */
  publishableKey?: string;
}

export interface IGatewayOrder {
  /** Razorpay order ID or Stripe PaymentIntent ID */
  orderId: string;
  checkout: IGatewayCheckout;
}

export interface IVerifyGatewayPaymentInput {
  orderId: string;
  /** Razorpay only: razorpay_payment_id from checkout */
  gatewayPaymentId?: string;
  /** Razorpay only: razorpay_signature from checkout */
  signature?: string;
}

export enum GatewayPaymentState {
  /** The gateway confirms the money was taken */
  PAID = 'PAID',
  /** Not paid (yet) */
  NOT_PAID = 'NOT_PAID',
  /** The proof sent by the client is wrong, for example a bad signature */
  INVALID = 'INVALID',
}

export interface IGatewayPaymentResult {
  state: GatewayPaymentState;
  gatewayPaymentId?: string;
  /** In paisa, when the gateway reports it */
  amount?: number;
}

export interface IGatewayWebhookEvent {
  orderId: string;
  gatewayPaymentId: string;
  /** In paisa */
  amount: number;
}

export interface IGatewayWebhookResult {
  signatureValid: boolean;
  /** Empty when the event is not one we act on */
  event?: IGatewayWebhookEvent;
}

/** One implementation per gateway: Razorpay, Stripe, ... */
export interface IPaymentGateway {
  readonly gateway: PaymentGateway;

  createOrder(input: ICreateGatewayOrderInput): Promise<IGatewayOrder>;

  /** Called from POST /payments/verify, right after checkout. */
  verifyPayment(
    input: IVerifyGatewayPaymentInput,
  ): Promise<IGatewayPaymentResult>;

  /** Server-to-server status check, used by the 30-minute expiry job. */
  fetchOrderStatus(orderId: string): Promise<IGatewayPaymentResult>;

  /** Checks the webhook signature and reads the event. */
  parseWebhook(rawBody: Buffer, signature: string): IGatewayWebhookResult;

  /** Stops the order from being paid later, where the gateway allows it. */
  cancelOrder(orderId: string): Promise<void>;
}
