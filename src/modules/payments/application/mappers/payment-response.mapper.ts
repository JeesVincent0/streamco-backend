import { Payment } from '../../domain/entity';
import { ICreatePaymentOutput } from '../outputs';

export class PaymentResponseMapper {
  static toCreatePaymentOutput(payment: Payment): ICreatePaymentOutput {
    return {
      id: payment.id,
      amount: payment.amount.getValue(),
      paymentGateway: payment.paymentGateway,
      status: payment.status,
      createdAt: payment.createdAt,
    };
  }
}
