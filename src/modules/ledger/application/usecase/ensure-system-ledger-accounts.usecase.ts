import {
  ILedgerAccountRepo,
  IEnsureSystemLedgerAccountsUsecase,
} from '../ports';

import { ILogger } from '@/shared/logger';
import { LedgerAccount } from '../../domain/entity';
import { IEnsureSystemLedgerAccountsOutput } from '../outputs';
import { SYSTEM_LEDGER_ACCOUNTS } from '../../domain/constants';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';

/**
 * Makes sure every shared platform account exists. Runs at startup.
 * An account that is already there is skipped, never changed.
 */
export class EnsureSystemLedgerAccountsUsecase implements IEnsureSystemLedgerAccountsUsecase {
  constructor(
    private readonly _accountRepo: ILedgerAccountRepo,
    private readonly _logger: ILogger,
  ) {}

  async execute(): Promise<IEnsureSystemLedgerAccountsOutput> {
    const created: string[] = [];
    const existing: string[] = [];

    for (const definition of SYSTEM_LEDGER_ACCOUNTS) {
      const result = await this._accountRepo.createIfMissing(
        LedgerAccount.createSystem(definition),
      );

      if (result.created) {
        created.push(definition.code);
        this._logger.log({
          event: LOG_EVENTS.LEDGER_SYSTEM_ACCOUNT_CREATED,
          context: 'EnsureSystemLedgerAccountsUsecase',
          code: definition.code,
          accountId: result.value.id,
        });
      } else {
        existing.push(definition.code);
      }
    }

    this._logger.log({
      event: LOG_EVENTS.LEDGER_SYSTEM_ACCOUNTS_READY,
      context: 'EnsureSystemLedgerAccountsUsecase',
      created: created.length,
      existing: existing.length,
    });

    return { created, existing };
  }
}
