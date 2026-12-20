import { WalletResponseMapper } from '../mappers';
import { IWalletTransactionsOutput } from '../outputs';
import { IGetWalletTransactionsInput } from '../inputs';
import { IGetWalletTransactionsUsecase } from '../ports';
import { userWalletAccountCode } from '@/modules/ledger/domain/constants';
import { IGetLedgerAccountStatementUsecase } from '@/modules/ledger/application/ports';

/** Every movement of the user's wallet money, read from the ledger. */
export class GetWalletTransactionsUsecase implements IGetWalletTransactionsUsecase {
  constructor(
    private readonly _getLedgerStatement: IGetLedgerAccountStatementUsecase,
  ) {}

  async execute(
    input: IGetWalletTransactionsInput,
  ): Promise<IWalletTransactionsOutput> {
    const { userId, ...query } = input;

    const { lines, pagination } = await this._getLedgerStatement.execute({
      ...query,
      accountCode: userWalletAccountCode(userId),
    });

    return {
      transactions: lines.map((line) =>
        WalletResponseMapper.toTransactionOutput(line),
      ),
      pagination,
    };
  }
}
