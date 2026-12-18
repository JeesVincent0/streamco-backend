import { Inject, Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { type ILogger, LOGGER_TOKEN } from '@/shared/logger';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';
import { type IEnsureSystemLedgerAccountsUsecase } from '../../application/ports';
import { ENSURE_SYSTEM_LEDGER_ACCOUNTS_USE_CASE_TOKEN } from '../../application/tokens';

/**
 * Runs once when the app starts: creates any missing shared ledger
 * account (Razorpay, Stripe, Streamco commission) and skips the rest.
 */
@Injectable()
export class SystemLedgerAccountsBootstrap implements OnApplicationBootstrap {
  constructor(
    @Inject(ENSURE_SYSTEM_LEDGER_ACCOUNTS_USE_CASE_TOKEN)
    private readonly _ensureSystemAccounts: IEnsureSystemLedgerAccountsUsecase,
    @Inject(LOGGER_TOKEN) private readonly _logger: ILogger,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    try {
      await this._ensureSystemAccounts.execute();
    } catch (error) {
      // Money can't be recorded without these accounts: stop the startup.
      this._logger.error({
        event: LOG_EVENTS.LEDGER_SYSTEM_ACCOUNTS_SETUP_FAILED,
        context: 'SystemLedgerAccountsBootstrap',
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  }
}
