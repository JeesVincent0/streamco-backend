import {
  ILedgerEntryRepo,
  ILedgerAccountRepo,
  IGetLedgerAccountStatementUsecase,
} from '../ports';

import { LedgerResponseMapper } from '../mappers';
import { IGetLedgerAccountStatementInput } from '../inputs';
import { ILedgerAccountStatementOutput } from '../outputs';

/**
 * Lists the money movements of one account. A user's account is created at
 * their first money movement, so a missing account is an empty statement.
 */
export class GetLedgerAccountStatementUsecase implements IGetLedgerAccountStatementUsecase {
  constructor(
    private readonly _accountRepo: ILedgerAccountRepo,
    private readonly _entryRepo: ILedgerEntryRepo,
  ) {}

  async execute(
    input: IGetLedgerAccountStatementInput,
  ): Promise<ILedgerAccountStatementOutput> {
    const { accountCode, ...query } = input;
    const account = await this._accountRepo.findByCode(accountCode);

    const { lines, total } = account
      ? await this._entryRepo.findStatement({ ...query, accountId: account.id })
      : { lines: [], total: 0 };

    return {
      lines: lines.map((line) => LedgerResponseMapper.toStatementLine(line)),
      pagination: {
        page: input.page,
        limit: input.limit,
        totalPages: Math.ceil(total / input.limit) || 1,
      },
    };
  }
}
