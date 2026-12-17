import {
  IPaymentRepo,
  IPaymentGatewayResolver,
  ICompletePaymentUsecase,
  IHandlePaymentWebhookUsecase,
} from '../ports';

import { ILogger } from '@/shared/logger';
import { BadRequestError } from '@/shared/errors';
import { IHandlePaymentWebhookInput } from '../inputs';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';

export class HandlePaymentWebhookUsecase implements IHandlePaymentWebhookUsecase {
  constructor(
    private readonly _paymentRepo: IPaymentRepo,
    private readonly _gatewayResolver: IPaymentGatewayResolver,
    private readonly _completePayment: ICompletePaymentUsecase,
    private readonly _logger: ILogger,
  ) {}

  async execute(input: IHandlePaymentWebhookInput): Promise<void> {
    const gateway = this._gatewayResolver.get(input.gateway);
    const result = gateway.parseWebhook(input.rawBody, input.signature);

    // Not really from Razorpay or Stripe: reject.
    if (!result.signatureValid) {
      this._logger.warn({
        event: LOG_EVENTS.PAYMENT_WEBHOOK_INVALID_SIGNATURE,
        context: 'HandlePaymentWebhookUsecase',
        gateway: input.gateway,
      });
      throw new BadRequestError(ERROR_MESSAGES.INVALID_WEBHOOK_SIGNATURE);
    }

    // A real event, but not one we act on. Reply 200 so it is not retried.
    if (!result.event) {
      this._logger.debug({
        event: LOG_EVENTS.PAYMENT_WEBHOOK_IGNORED,
        context: 'HandlePaymentWebhookUsecase',
        gateway: input.gateway,
      });
      return;
    }

    const { orderId, gatewayPaymentId, amount } = result.event;

    const payment = await this._paymentRepo.findByGatewayOrderId(
      input.gateway,
      orderId,
    );

    // For example a payment made from another app on the same account.
    if (!payment) {
      this._logger.warn({
        event: LOG_EVENTS.PAYMENT_WEBHOOK_UNKNOWN_ORDER,
        context: 'HandlePaymentWebhookUsecase',
        gateway: input.gateway,
        gatewayOrderId: orderId,
      });
      return;
    }

    // Also runs for a CANCELLED payment: the money was taken, so credit it.
    await this._completePayment.execute({
      payment,
      gatewayPaymentId,
      paidAmount: amount,
      source: `webhook:${input.gateway}`,
    });
  }
}
