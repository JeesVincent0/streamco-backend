import { IEnsureSystemLedgerAccountsOutput } from '../../outputs';

export interface IEnsureSystemLedgerAccountsUsecase {
  execute(): Promise<IEnsureSystemLedgerAccountsOutput>;
}
