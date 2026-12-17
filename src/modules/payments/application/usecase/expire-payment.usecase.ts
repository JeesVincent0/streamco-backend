import {
  IPaymentRepo,
  IPaymentGateway,
  GatewayPaymentState,
  IExpirePaymentUsecase,
  IPaymentGatewayResolver,
  ICompletePaymentUsecase,
} from '../ports';

import { ILogger } from '@/shared/logger';
import { IExpirePaymentInput } from '../inputs';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';

/** Runs from the queue 30 minutes after a top-up starts. */
export class ExpirePaymentUsecase implements IExpirePaymentUsecase {
  constructor(
    private readonly _paymentRepo: IPaymentRepo,
    private readonly _gatewayResolver: IPaymentGatewayResolver,
    private readonly _completePayment: ICompletePaymentUsecase,
    private readonly _logger: ILogger,
  ) {}

  async execute(input: IExpirePaymentInput): Promise<void> {
    const payment = await this._paymentRepo.findById(input.paymentId);

    // Already SUCCESS or CANCELLED: nothing to do.
    if (!payment || !payment.isPending()) return;

    const gateway = this._gatewayResolver.get(payment.paymentGateway);

    if (payment.gatewayOrderId) {
      // Ask the gateway first: a slow UPI payment may have gone through.
      // If this call fails, the error makes BullMQ retry the job.
      const result = await gateway.fetchOrderStatus(payment.gatewayOrderId);

      if (
        result.state === GatewayPaymentState.PAID &&
        result.gatewayPaymentId
      ) {
        await this._completePayment.execute({
          payment,
          gatewayPaymentId: result.gatewayPaymentId,
          paidAmount: result.amount,
          source: 'expiry',
        });
        return;
      }
    }

    const cancelled = await this._paymentRepo.markCancelledIfPending(
      payment.id,
    );

    // Verify or a webhook finished it in the meantime.
    if (!cancelled) return;

    if (payment.gatewayOrderId) {
      await this.cancelAtGateway(payment.id, payment.gatewayOrderId, gateway);
    }

    this._logger.log({
      event: LOG_EVENTS.PAYMENT_EXPIRED_CANCELLED,
      context: 'ExpirePaymentUsecase',
      paymentId: payment.id,
      userId: payment.userId,
    });
  }

  /** Best effort. If a payment still lands later, its webhook credits it. */
  private async cancelAtGateway(
    paymentId: string,
    orderId: string,
    gateway: IPaymentGateway,
  ) {
    try {
      await gateway.cancelOrder(orderId);
    } catch (error) {
      this._logger.warn({
        event: LOG_EVENTS.PAYMENT_GATEWAY_CANCEL_FAILED,
        context: 'ExpirePaymentUsecase',
        paymentId,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }
}
