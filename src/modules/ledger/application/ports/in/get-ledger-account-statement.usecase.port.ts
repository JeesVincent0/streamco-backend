import { IGetLedgerAccountStatementInput } from '../../inputs';
import { ILedgerAccountStatementOutput } from '../../outputs';

export interface IGetLedgerAccountStatementUsecase {
  execute(
    input: IGetLedgerAccountStatementInput,
  ): Promise<ILedgerAccountStatementOutput>;
}
