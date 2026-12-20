import { Provider } from '@nestjs/common';
import { IWalletRepo } from '../application/ports';
import {
  GetWalletUsecase,
  GetWalletTransactionsUsecase,
} from '../application/usecase';
import {
  OwnerWalletBalanceAdapter,
  WalletCreditAdapter,
} from '../infrastructure/adapters';
import { WalletRepositoryMongooseImpl } from '../infrastructure/repository';
import { WALLET_CREDIT_PORT_TOKEN } from '@/modules/payments/application/tokens';
import { OWNER_WALLET_BALANCE_PORT_TOKEN } from '@/modules/channels/application/token';
import {
  WALLET_REPOSITORY_TOKEN,
  GET_WALLET_USE_CASE_TOKEN,
  GET_WALLET_TRANSACTIONS_USE_CASE_TOKEN,
} from '../application/tokens';
import { IGetLedgerAccountStatementUsecase } from '@/modules/ledger/application/ports';
import { GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN } from '@/modules/ledger/application/tokens';

export const walletProviders: Provider[] = [
  {
    provide: GET_WALLET_USE_CASE_TOKEN,
    useFactory: (walletRepo: IWalletRepo) => {
      return new GetWalletUsecase(walletRepo);
    },
    inject: [WALLET_REPOSITORY_TOKEN],
  },

  {
    provide: GET_WALLET_TRANSACTIONS_USE_CASE_TOKEN,
    useFactory: (getLedgerStatement: IGetLedgerAccountStatementUsecase) => {
      return new GetWalletTransactionsUsecase(getLedgerStatement);
    },
    inject: [GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN],
  },

  {
    provide: WALLET_REPOSITORY_TOKEN,
    useClass: WalletRepositoryMongooseImpl,
  },

  {
    provide: WALLET_CREDIT_PORT_TOKEN,
    useClass: WalletCreditAdapter,
  },

  {
    provide: OWNER_WALLET_BALANCE_PORT_TOKEN,
    useClass: OwnerWalletBalanceAdapter,
  },
];
