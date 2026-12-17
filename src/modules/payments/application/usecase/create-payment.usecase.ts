import {
  IPaymentRepo,
  IGatewayOrder,
  IPaymentGateway,
  IPaymentExpiryQueue,
  ICreatePaymentUsecase,
  IPaymentGatewayResolver,
} from '../ports';

import { ILogger } from '@/shared/logger';
import { BadRequestError } from '@/shared/errors';
import { Payment } from '../../domain/entity';
import { ICreatePaymentInput } from '../inputs';
import { ICreatePaymentOutput } from '../outputs';
import { PaymentResponseMapper } from '../mappers';
import { Amount } from '../../domain/value-objects';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';

export class CreatePaymentUsecase implements ICreatePaymentUsecase {
  constructor(
    private readonly _paymentRepo: IPaymentRepo,
    private readonly _gatewayResolver: IPaymentGatewayResolver,
    private readonly _expiryQueue: IPaymentExpiryQueue,
    private readonly _logger: ILogger,
  ) {}

  async execute(input: ICreatePaymentInput): Promise<ICreatePaymentOutput> {
    // Fails fast for an unknown gateway, before anything is saved.
    const gateway = this._gatewayResolver.get(input.paymentGateway);

    // 1. Save the payment as PENDING first, so there is always a record.
    const payment = Payment.create({
      userId: input.userId,
      amount: Amount.create(input.amount),
      paymentGateway: input.paymentGateway,
    });

    await this._paymentRepo.save(payment);

    this._logger.log({
      event: LOG_EVENTS.PAYMENT_CREATED,
      context: 'CreatePaymentUsecase',
      paymentId: payment.id,
      userId: payment.userId,
    });

    // 2. Ask Razorpay or Stripe for an order.
    const order = await this.createGatewayOrder(payment, gateway);

    // 3. Keep the order ID on the payment, for verify and webhooks.
    payment.attachGatewayOrder(order.orderId);
    await this._paymentRepo.save(payment);

    // 4. Cancel it automatically if it is still pending after 30 minutes.
    await this._expiryQueue.scheduleExpiry(payment.id, payment.expiresAt);

    this._logger.log({
      event: LOG_EVENTS.PAYMENT_GATEWAY_ORDER_CREATED,
      context: 'CreatePaymentUsecase',
      paymentId: payment.id,
      gateway: payment.paymentGateway,
      gatewayOrderId: order.orderId,
    });

    return PaymentResponseMapper.toCreatePaymentOutput(payment, order);
  }

  private async createGatewayOrder(
    payment: Payment,
    gateway: IPaymentGateway,
  ): Promise<IGatewayOrder> {
    try {
      return await gateway.createOrder({
        paymentId: payment.id,
        amount: payment.amount.getValue(),
        currency: payment.currency,
      });
    } catch (error) {
      // The order never existed, so nobody can pay it: cancel right away.
      payment.cancel();
      await this._paymentRepo.save(payment);

      this._logger.error({
        event: LOG_EVENTS.PAYMENT_GATEWAY_ORDER_FAILED,
        context: 'CreatePaymentUsecase',
        paymentId: payment.id,
        gateway: payment.paymentGateway,
        error: error instanceof Error ? error.message : String(error),
      });

      throw new BadRequestError(ERROR_MESSAGES.PAYMENT_COULD_NOT_START);
    }
  }
}
