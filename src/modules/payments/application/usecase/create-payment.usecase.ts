import { ILogger } from '@/shared/logger';
import { Payment } from '../../domain/entity';
import { ICreatePaymentInput } from '../inputs';
import { ICreatePaymentOutput } from '../outputs';
import { PaymentResponseMapper } from '../mappers';
import { Amount } from '../../domain/value-objects';
import { ICreatePaymentUsecase, IPaymentRepo } from '../ports';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';

export class CreatePaymentUsecase implements ICreatePaymentUsecase {
  constructor(
    private readonly _paymentRepo: IPaymentRepo,
    private readonly _logger: ILogger,
  ) {}

  async execute(input: ICreatePaymentInput): Promise<ICreatePaymentOutput> {
    const payment = Payment.create({
      userId: input.userId,
      amount: Amount.create(input.amount),
      paymentGateway: input.paymentGateway,
    });

    const savedPayment = await this._paymentRepo.save(payment);

    this._logger.log({
      event: LOG_EVENTS.PAYMENT_CREATED,
      context: 'CreatePaymentUsecase',
      paymentId: savedPayment.id,
      userId: savedPayment.userId,
    });

    return PaymentResponseMapper.toCreatePaymentOutput(savedPayment);
  }
}
