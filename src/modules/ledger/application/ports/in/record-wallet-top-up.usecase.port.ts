import { IRecordWalletTopUpInput } from '../../inputs';
import { IPostLedgerTransactionOutput } from '../../outputs';

export interface IRecordWalletTopUpUsecase {
  execute(
    input: IRecordWalletTopUpInput,
  ): Promise<IPostLedgerTransactionOutput>;
}
