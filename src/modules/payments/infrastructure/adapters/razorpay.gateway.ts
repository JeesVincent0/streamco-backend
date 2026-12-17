import Razorpay from 'razorpay';
import {
  IPaymentGateway,
  IGatewayOrder,
  GatewayPaymentState,
  IGatewayPaymentResult,
  IGatewayWebhookResult,
  ICreateGatewayOrderInput,
  IVerifyGatewayPaymentInput,
} from '../../application/ports';

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { requireConfig } from './gateway-config';
import { PaymentGateway } from '../../domain/enums';
import { hmacSha256Hex, isSameSignature } from './hmac-signature';

interface RazorpayPaymentEntity {
  id: string;
  order_id: string;
  amount: number;
  status: string;
}

interface RazorpayWebhookBody {
  event?: string;
  payload?: { payment?: { entity?: RazorpayPaymentEntity } };
}

/** Webhook events that mean the money was captured. */
const PAID_EVENTS = new Set(['payment.captured', 'order.paid']);

@Injectable()
export class RazorpayGateway implements IPaymentGateway {
  readonly gateway = PaymentGateway.RAZORPAY;

  private _client?: Razorpay;

  constructor(private readonly _config: ConfigService) {}

  async createOrder(input: ICreateGatewayOrderInput): Promise<IGatewayOrder> {
    const order = await this.client().orders.create({
      amount: input.amount,
      currency: input.currency,
      receipt: input.paymentId,
      notes: { paymentId: input.paymentId },
    });

    return {
      orderId: order.id,
      checkout: { keyId: requireConfig(this._config, 'RAZORPAY_KEY_ID') },
    };
  }

  /**
   * Razorpay signs `order_id|payment_id` with our key secret.
   * We rebuild it ourselves, so no call to Razorpay is needed.
   */
  verifyPayment(
    input: IVerifyGatewayPaymentInput,
  ): Promise<IGatewayPaymentResult> {
    const { orderId, gatewayPaymentId, signature } = input;

    if (!gatewayPaymentId || !signature) {
      return Promise.resolve({ state: GatewayPaymentState.INVALID });
    }

    const expected = hmacSha256Hex(
      `${orderId}|${gatewayPaymentId}`,
      requireConfig(this._config, 'RAZORPAY_KEY_SECRET'),
    );

    if (!isSameSignature(expected, signature)) {
      return Promise.resolve({ state: GatewayPaymentState.INVALID });
    }

    return Promise.resolve({
      state: GatewayPaymentState.PAID,
      gatewayPaymentId,
    });
  }

  async fetchOrderStatus(orderId: string): Promise<IGatewayPaymentResult> {
    const { items } = await this.client().orders.fetchPayments(orderId);
    const captured = items.find((payment) => payment.status === 'captured');

    if (!captured) return { state: GatewayPaymentState.NOT_PAID };

    return {
      state: GatewayPaymentState.PAID,
      gatewayPaymentId: captured.id,
      amount: Number(captured.amount),
    };
  }

  /** The `X-Razorpay-Signature` header is HMAC-SHA256 of the raw body. */
  parseWebhook(rawBody: Buffer, signature: string): IGatewayWebhookResult {
    const expected = hmacSha256Hex(
      rawBody,
      requireConfig(this._config, 'RAZORPAY_WEBHOOK_SECRET'),
    );

    if (!signature || !isSameSignature(expected, signature)) {
      return { signatureValid: false };
    }

    const body = JSON.parse(rawBody.toString('utf8')) as RazorpayWebhookBody;
    const payment = body.payload?.payment?.entity;

    if (!body.event || !PAID_EVENTS.has(body.event) || !payment?.order_id) {
      return { signatureValid: true };
    }

    return {
      signatureValid: true,
      event: {
        orderId: payment.order_id,
        gatewayPaymentId: payment.id,
        amount: Number(payment.amount),
      },
    };
  }

  /** Razorpay orders can't be cancelled. A late payment is still credited. */
  cancelOrder(): Promise<void> {
    return Promise.resolve();
  }

  /** Created on first use, so the app still starts without Razorpay keys. */
  private client(): Razorpay {
    this._client ??= new Razorpay({
      key_id: requireConfig(this._config, 'RAZORPAY_KEY_ID'),
      key_secret: requireConfig(this._config, 'RAZORPAY_KEY_SECRET'),
    });
    return this._client;
  }
}
