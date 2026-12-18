import { IPostLedgerTransactionInput } from '../../inputs';
import { IPostLedgerTransactionOutput } from '../../outputs';

export interface IPostLedgerTransactionUsecase {
  execute(
    input: IPostLedgerTransactionInput,
  ): Promise<IPostLedgerTransactionOutput>;
}
