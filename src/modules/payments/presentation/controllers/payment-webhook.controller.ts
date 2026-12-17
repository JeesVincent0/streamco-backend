import {
  Req,
  Post,
  Inject,
  Headers,
  HttpCode,
  Controller,
  HttpStatus,
  type RawBodyRequest,
} from '@nestjs/common';

import type { Request } from 'express';
import { BadRequestError } from '@/shared/errors';
import { ROUTES } from '@/shared/constants/routes';
import { ResponseMessage } from '@/shared/decorators';
import { PaymentGateway } from '../../domain/enums';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import { SUCCESS_MESSAGE } from '@/shared/constants/success-messages';
import type { IHandlePaymentWebhookUsecase } from '../../application/ports';
import { HANDLE_PAYMENT_WEBHOOK_USE_CASE_TOKEN } from '../../application/tokens';

/**
 * Called by Razorpay and Stripe, not by our frontend, so there are no auth
 * guards. Each request is trusted only after its signature is checked.
 */
@Controller(ROUTES.PAYMENTS.ROOT)
export class PaymentWebhookController {
  constructor(
    @Inject(HANDLE_PAYMENT_WEBHOOK_USE_CASE_TOKEN)
    private readonly _handleWebhook: IHandlePaymentWebhookUsecase,
  ) {}

  @Post(ROUTES.PAYMENTS.WEBHOOK_RAZORPAY)
  @HttpCode(HttpStatus.OK)
  @ResponseMessage(SUCCESS_MESSAGE.WEBHOOK_RECEIVED_SUCCESSFULLY)
  async razorpayWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('x-razorpay-signature') signature?: string,
  ) {
    await this._handleWebhook.execute({
      gateway: PaymentGateway.RAZORPAY,
      rawBody: this.rawBodyOf(req),
      signature: signature ?? '',
    });
  }

  @Post(ROUTES.PAYMENTS.WEBHOOK_STRIPE)
  @HttpCode(HttpStatus.OK)
  @ResponseMessage(SUCCESS_MESSAGE.WEBHOOK_RECEIVED_SUCCESSFULLY)
  async stripeWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature?: string,
  ) {
    await this._handleWebhook.execute({
      gateway: PaymentGateway.STRIPE,
      rawBody: this.rawBodyOf(req),
      signature: signature ?? '',
    });
  }

  /** Saved by the JSON parser in main.ts for webhook routes only. */
  private rawBodyOf(req: RawBodyRequest<Request>): Buffer {
    if (!req.rawBody) {
      throw new BadRequestError(ERROR_MESSAGES.INVALID_WEBHOOK_SIGNATURE);
    }
    return req.rawBody;
  }
}
