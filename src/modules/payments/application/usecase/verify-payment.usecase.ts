import {
  IPaymentRepo,
  GatewayPaymentState,
  IVerifyPaymentUsecase,
  IPaymentGatewayResolver,
  ICompletePaymentUsecase,
} from '../ports';

import { ILogger } from '@/shared/logger';
import { BadRequestError } from '@/shared/errors';
import { IVerifyPaymentInput } from '../inputs';
import { PaymentResponseMapper } from '../mappers';
import { IPaymentStatusOutput } from '../outputs';
import { PaymentStatus } from '../../domain/enums';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';

export class VerifyPaymentUsecase implements IVerifyPaymentUsecase {
  constructor(
    private readonly _paymentRepo: IPaymentRepo,
    private readonly _gatewayResolver: IPaymentGatewayResolver,
    private readonly _completePayment: ICompletePaymentUsecase,
    private readonly _logger: ILogger,
  ) {}

  async execute(input: IVerifyPaymentInput): Promise<IPaymentStatusOutput> {
    const payment = await this._paymentRepo.findById(input.paymentId);

    // Same message for "missing" and "someone else's", so IDs can't be probed.
    if (!payment || !payment.belongsTo(input.userId)) {
      throw new BadRequestError(ERROR_MESSAGES.PAYMENT_NOT_FOUND);
    }

    // Already done (for example by the webhook): nothing to check.
    if (payment.isSuccessful() || !payment.gatewayOrderId) {
      return PaymentResponseMapper.toPaymentStatusOutput(payment);
    }

    const gateway = this._gatewayResolver.get(payment.paymentGateway);

    const result = await gateway.verifyPayment({
      orderId: payment.gatewayOrderId,
      gatewayPaymentId: input.razorpayPaymentId,
      signature: input.razorpaySignature,
    });

    if (result.state === GatewayPaymentState.INVALID) {
      this._logger.warn({
        event: LOG_EVENTS.PAYMENT_VERIFICATION_FAILED,
        context: 'VerifyPaymentUsecase',
        paymentId: payment.id,
        userId: input.userId,
      });
      throw new BadRequestError(ERROR_MESSAGES.PAYMENT_VERIFICATION_FAILED);
    }

    // Not paid yet (for example a slow UPI payment): the webhook or the
    // expiry job will finish it later.
    if (
      result.state === GatewayPaymentState.NOT_PAID ||
      !result.gatewayPaymentId
    ) {
      return PaymentResponseMapper.toPaymentStatusOutput(payment);
    }

    await this._completePayment.execute({
      payment,
      gatewayPaymentId: result.gatewayPaymentId,
      paidAmount: result.amount,
      source: 'verify',
    });

    const updated = await this._paymentRepo.findById(payment.id);

    return PaymentResponseMapper.toPaymentStatusOutput(
      updated ?? payment,
      updated?.status ?? PaymentStatus.SUCCESS,
    );
  }
}
