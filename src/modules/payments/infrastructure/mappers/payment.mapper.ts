import { PaymentDocument } from '../schema';
import { Payment } from '../../domain/entity';
import { Amount } from '../../domain/value-objects';

export class PaymentMapper {
  static toPersistence(entity: Payment) {
    return {
      id: entity.id,
      userId: entity.userId,
      amount: entity.amount.getValue(),
      paymentGateway: entity.paymentGateway,
      status: entity.status,
      gatewayOrderId: entity.gatewayOrderId,
      gatewayPaymentId: entity.gatewayPaymentId,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  static toDomain(doc: PaymentDocument): Payment {
    return Payment.restore({
      id: doc.id,
      userId: doc.userId,
      amount: Amount.create(doc.amount),
      paymentGateway: doc.paymentGateway,
      status: doc.status,
      gatewayOrderId: doc.gatewayOrderId ?? undefined,
      gatewayPaymentId: doc.gatewayPaymentId ?? undefined,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}
