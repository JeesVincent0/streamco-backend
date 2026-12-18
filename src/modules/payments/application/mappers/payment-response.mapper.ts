import { Payment } from '../../domain/entity';
import { PaymentStatus } from '../../domain/enums';
import { IGatewayOrder } from '../ports/out';
import {
  ITransactionOutput,
  ICreatePaymentOutput,
  IPaymentStatusOutput,
} from '../outputs';

export class PaymentResponseMapper {
  static toCreatePaymentOutput(
    payment: Payment,
    order: IGatewayOrder,
  ): ICreatePaymentOutput {
    return {
      id: payment.id,
      amount: payment.amount.getValue(),
      currency: payment.currency,
      paymentGateway: payment.paymentGateway,
      status: payment.status,
      gatewayOrderId: order.orderId,
      checkout: order.checkout,
      expiresAt: payment.expiresAt,
      createdAt: payment.createdAt,
    };
  }

  static toPaymentStatusOutput(
    payment: Payment,
    status: PaymentStatus = payment.status,
  ): IPaymentStatusOutput {
    return {
      id: payment.id,
      amount: payment.amount.getValue(),
      currency: payment.currency,
      paymentGateway: payment.paymentGateway,
      status,
    };
  }

  static toTransactionOutput(payment: Payment): ITransactionOutput {
    return {
      id: payment.id,
      amount: payment.amount.getValue(),
      currency: payment.currency,
      paymentGateway: payment.paymentGateway,
      status: payment.status,
      gatewayPaymentId: payment.gatewayPaymentId ?? null,
      createdAt: payment.createdAt,
      updatedAt: payment.updatedAt,
    };
  }
}
