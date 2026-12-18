import { IGetLedgerAccountBalanceInput } from '../../inputs';
import { ILedgerAccountBalanceOutput } from '../../outputs';

export interface IGetLedgerAccountBalanceUsecase {
  execute(
    input: IGetLedgerAccountBalanceInput,
  ): Promise<ILedgerAccountBalanceOutput>;
}
