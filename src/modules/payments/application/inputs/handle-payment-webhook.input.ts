import { PaymentGateway } from '../../domain/enums';

export interface IHandlePaymentWebhookInput {
  gateway: PaymentGateway;
  /** The exact bytes the gateway sent; signatures are checked against these */
  rawBody: Buffer;
  signature: string;
}
