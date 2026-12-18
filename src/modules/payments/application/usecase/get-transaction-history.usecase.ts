import { PaymentResponseMapper } from '../mappers';
import { ITransactionHistoryOutput } from '../outputs';
import { IGetTransactionHistoryInput } from '../inputs';
import { IGetTransactionHistoryUsecase, IPaymentRepo } from '../ports';

export class GetTransactionHistoryUsecase implements IGetTransactionHistoryUsecase {
  constructor(private readonly _paymentRepo: IPaymentRepo) {}

  async execute(
    input: IGetTransactionHistoryInput,
  ): Promise<ITransactionHistoryOutput> {
    const { payments, total } = await this._paymentRepo.findByUser(input);

    return {
      transactions: payments.map((payment) =>
        PaymentResponseMapper.toTransactionOutput(payment),
      ),
      pagination: {
        page: input.page,
        limit: input.limit,
        totalPages: Math.ceil(total / input.limit) || 1,
      },
    };
  }
}
