import { Payment } from '../../../domain/entity';
import { PaymentGateway } from '../../../domain/enums';
import { IGetTransactionHistoryInput } from '../../inputs';
import { IBaseRepositoryPort } from '@/shared/application/ports';

export interface IPaymentRepo extends IBaseRepositoryPort<Payment> {
  findByGatewayOrderId(
    gateway: PaymentGateway,
    gatewayOrderId: string,
  ): Promise<Payment | null>;

  /** One page of the user's payments, and the total that match the filters. */
  findByUser(
    params: IGetTransactionHistoryInput,
  ): Promise<{ payments: Payment[]; total: number }>;

  /**
   * Atomically sets the status to SUCCESS unless it already is.
   * A CANCELLED payment can still become SUCCESS, because the money was taken.
   * Returns false when the payment was already SUCCESS.
   */
  markSucceeded(paymentId: string, gatewayPaymentId: string): Promise<boolean>;

  /**
   * Atomically sets the status to CANCELLED only if it is still PENDING.
   * Returns false when something else changed it first.
   */
  markCancelledIfPending(paymentId: string): Promise<boolean>;
}
