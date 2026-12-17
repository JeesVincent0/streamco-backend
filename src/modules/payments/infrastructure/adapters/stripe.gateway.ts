import Stripe from 'stripe';
import {
  IPaymentGateway,
  IGatewayOrder,
  GatewayPaymentState,
  IGatewayPaymentResult,
  IGatewayWebhookResult,
  ICreateGatewayOrderInput,
} from '../../application/ports';

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { requireConfig } from './gateway-config';
import { PaymentGateway } from '../../domain/enums';

/** PaymentIntent states that can no longer be cancelled. */
const FINAL_STATES = new Set(['succeeded', 'canceled']);

@Injectable()
export class StripeGateway implements IPaymentGateway {
  readonly gateway = PaymentGateway.STRIPE;

  private _client?: Stripe;

  constructor(private readonly _config: ConfigService) {}

  /** A Stripe PaymentIntent plays the same role as a Razorpay order. */
  async createOrder(input: ICreateGatewayOrderInput): Promise<IGatewayOrder> {
    const intent = await this.client().paymentIntents.create(
      {
        amount: input.amount,
        currency: input.currency.toLowerCase(),
        metadata: { paymentId: input.paymentId },
        automatic_payment_methods: { enabled: true },
      },
      // A retry of the same payment never creates a second intent.
      { idempotencyKey: `payment-${input.paymentId}` },
    );

    if (!intent.client_secret) {
      throw new Error('Stripe did not return a client secret');
    }

    return {
      orderId: intent.id,
      checkout: {
        clientSecret: intent.client_secret,
        publishableKey: requireConfig(this._config, 'STRIPE_PUBLISHABLE_KEY'),
      },
    };
  }

  /** Stripe sends no signature to the browser, so we ask Stripe directly. */
  verifyPayment(input: { orderId: string }): Promise<IGatewayPaymentResult> {
    return this.fetchOrderStatus(input.orderId);
  }

  async fetchOrderStatus(orderId: string): Promise<IGatewayPaymentResult> {
    const intent = await this.client().paymentIntents.retrieve(orderId);

    if (intent.status !== 'succeeded') {
      return { state: GatewayPaymentState.NOT_PAID };
    }

    return {
      state: GatewayPaymentState.PAID,
      gatewayPaymentId: this.paymentIdOf(intent),
      amount: intent.amount_received,
    };
  }

  /** `Stripe-Signature` is checked by the SDK against the raw body. */
  parseWebhook(rawBody: Buffer, signature: string): IGatewayWebhookResult {
    let event: Stripe.Event;

    try {
      event = this.client().webhooks.constructEvent(
        rawBody,
        signature,
        requireConfig(this._config, 'STRIPE_WEBHOOK_SECRET'),
      );
    } catch {
      return { signatureValid: false };
    }

    if (event.type !== 'payment_intent.succeeded') {
      return { signatureValid: true };
    }

    const intent = event.data.object;

    return {
      signatureValid: true,
      event: {
        orderId: intent.id,
        gatewayPaymentId: this.paymentIdOf(intent),
        amount: intent.amount_received,
      },
    };
  }

  /** Cancels the PaymentIntent so it can't be paid after it expired. */
  async cancelOrder(orderId: string): Promise<void> {
    const intent = await this.client().paymentIntents.retrieve(orderId);
    if (FINAL_STATES.has(intent.status)) return;
    await this.client().paymentIntents.cancel(orderId);
  }

  private paymentIdOf(intent: Stripe.PaymentIntent): string {
    const charge = intent.latest_charge;
    if (typeof charge === 'string') return charge;
    return charge?.id ?? intent.id;
  }

  /** Created on first use, so the app still starts without Stripe keys. */
  private client(): Stripe {
    this._client ??= new Stripe(
      requireConfig(this._config, 'STRIPE_SECRET_KEY'),
    );
    return this._client;
  }
}
