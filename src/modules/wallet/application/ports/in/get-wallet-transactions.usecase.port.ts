import { IGetWalletTransactionsInput } from '../../inputs';
import { IWalletTransactionsOutput } from '../../outputs';

export interface IGetWalletTransactionsUsecase {
  execute(
    input: IGetWalletTransactionsInput,
  ): Promise<IWalletTransactionsOutput>;
}
