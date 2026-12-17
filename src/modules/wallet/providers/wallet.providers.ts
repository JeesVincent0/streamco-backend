import { Provider } from '@nestjs/common';
import { IWalletRepo } from '../application/ports';
import { GetWalletUsecase } from '../application/usecase';
import { WalletCreditAdapter } from '../infrastructure/adapters';
import { WalletRepositoryMongooseImpl } from '../infrastructure/repository';
import { WALLET_CREDIT_PORT_TOKEN } from '@/modules/payments/application/tokens';
import {
  WALLET_REPOSITORY_TOKEN,
  GET_WALLET_USE_CASE_TOKEN,
} from '../application/tokens';

export const walletProviders: Provider[] = [
  {
    provide: GET_WALLET_USE_CASE_TOKEN,
    useFactory: (walletRepo: IWalletRepo) => {
      return new GetWalletUsecase(walletRepo);
    },
    inject: [WALLET_REPOSITORY_TOKEN],
  },

  {
    provide: WALLET_REPOSITORY_TOKEN,
    useClass: WalletRepositoryMongooseImpl,
  },

  {
    provide: WALLET_CREDIT_PORT_TOKEN,
    useClass: WalletCreditAdapter,
  },
];
