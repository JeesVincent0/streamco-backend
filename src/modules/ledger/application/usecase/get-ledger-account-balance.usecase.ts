import {
  ILedgerEntryRepo,
  ILedgerAccountRepo,
  IGetLedgerAccountBalanceUsecase,
} from '../ports';

import { LedgerResponseMapper } from '../mappers';
import { LedgerRuleError } from '../../domain/errors';
import { IGetLedgerAccountBalanceInput } from '../inputs';
import { ILedgerAccountBalanceOutput } from '../outputs';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';

/** The balance is never stored: it is worked out from the entries. */
export class GetLedgerAccountBalanceUsecase implements IGetLedgerAccountBalanceUsecase {
  constructor(
    private readonly _accountRepo: ILedgerAccountRepo,
    private readonly _entryRepo: ILedgerEntryRepo,
  ) {}

  async execute(
    input: IGetLedgerAccountBalanceInput,
  ): Promise<ILedgerAccountBalanceOutput> {
    const account = await this._accountRepo.findByCode(input.accountCode);

    if (!account) {
      throw new LedgerRuleError(
        `${ERROR_MESSAGES.LEDGER_ACCOUNT_NOT_FOUND}: ${input.accountCode}`,
      );
    }

    const totals = await this._entryRepo.totalsForAccount(account.id);

    return LedgerResponseMapper.toBalanceOutput(account, totals);
  }
}
