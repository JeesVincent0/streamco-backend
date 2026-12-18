import { IGetTransactionHistoryInput } from '../../inputs';
import { ITransactionHistoryOutput } from '../../outputs';

export interface IGetTransactionHistoryUsecase {
  execute(
    input: IGetTransactionHistoryInput,
  ): Promise<ITransactionHistoryOutput>;
}
