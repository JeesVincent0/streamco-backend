import {
  LEDGER_ENTRY_REPOSITORY_TOKEN,
  LEDGER_ACCOUNT_REPOSITORY_TOKEN,
  LEDGER_TRANSACTION_REPOSITORY_TOKEN,
  POST_LEDGER_TRANSACTION_USE_CASE_TOKEN,
  GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN,
  ENSURE_SYSTEM_LEDGER_ACCOUNTS_USE_CASE_TOKEN,
} from '../application/tokens';

import {
  ILedgerEntryRepo,
  ILedgerAccountRepo,
  ILedgerTransactionRepo,
} from '../application/ports';

import {
  PostLedgerTransactionUsecase,
  GetLedgerAccountBalanceUsecase,
  EnsureSystemLedgerAccountsUsecase,
} from '../application/usecase';

import {
  LedgerEntryRepositoryMongooseImpl,
  LedgerAccountRepositoryMongooseImpl,
  LedgerTransactionRepositoryMongooseImpl,
} from '../infrastructure/repository';

import { Provider } from '@nestjs/common';
import { ILogger, LOGGER_TOKEN } from '@/shared/logger';
import { SystemLedgerAccountsBootstrap } from '../infrastructure/bootstrap';

export const ledgerProviders: Provider[] = [
  // Use cases
  {
    provide: POST_LEDGER_TRANSACTION_USE_CASE_TOKEN,
    useFactory: (
      accountRepo: ILedgerAccountRepo,
      transactionRepo: ILedgerTransactionRepo,
      entryRepo: ILedgerEntryRepo,
      logger: ILogger,
    ) => {
      return new PostLedgerTransactionUsecase(
        accountRepo,
        transactionRepo,
        entryRepo,
        logger,
      );
    },
    inject: [
      LEDGER_ACCOUNT_REPOSITORY_TOKEN,
      LEDGER_TRANSACTION_REPOSITORY_TOKEN,
      LEDGER_ENTRY_REPOSITORY_TOKEN,
      LOGGER_TOKEN,
    ],
  },

  {
    provide: GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN,
    useFactory: (
      accountRepo: ILedgerAccountRepo,
      entryRepo: ILedgerEntryRepo,
    ) => {
      return new GetLedgerAccountBalanceUsecase(accountRepo, entryRepo);
    },
    inject: [LEDGER_ACCOUNT_REPOSITORY_TOKEN, LEDGER_ENTRY_REPOSITORY_TOKEN],
  },

  {
    provide: ENSURE_SYSTEM_LEDGER_ACCOUNTS_USE_CASE_TOKEN,
    useFactory: (accountRepo: ILedgerAccountRepo, logger: ILogger) => {
      return new EnsureSystemLedgerAccountsUsecase(accountRepo, logger);
    },
    inject: [LEDGER_ACCOUNT_REPOSITORY_TOKEN, LOGGER_TOKEN],
  },

  // Repositories
  {
    provide: LEDGER_ACCOUNT_REPOSITORY_TOKEN,
    useClass: LedgerAccountRepositoryMongooseImpl,
  },
  {
    provide: LEDGER_TRANSACTION_REPOSITORY_TOKEN,
    useClass: LedgerTransactionRepositoryMongooseImpl,
  },
  {
    provide: LEDGER_ENTRY_REPOSITORY_TOKEN,
    useClass: LedgerEntryRepositoryMongooseImpl,
  },

  // Startup: create the shared accounts if missing
  SystemLedgerAccountsBootstrap,
];
