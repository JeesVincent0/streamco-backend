import {
  PAYMENT_REPOSITORY_TOKEN,
  CREATE_PAYMENT_USE_CASE_TOKEN,
} from '../application/tokens';

import { Provider } from '@nestjs/common';
import { IPaymentRepo } from '../application/ports';
import { ILogger, LOGGER_TOKEN } from '@/shared/logger';
import { CreatePaymentUsecase } from '../application/usecase';
import { PaymentRepositoryMongooseImpl } from '../infrastructure/repository';

export const paymentProviders: Provider[] = [
  {
    provide: CREATE_PAYMENT_USE_CASE_TOKEN,
    useFactory: (paymentRepo: IPaymentRepo, logger: ILogger) => {
      return new CreatePaymentUsecase(paymentRepo, logger);
    },
    inject: [PAYMENT_REPOSITORY_TOKEN, LOGGER_TOKEN],
  },

  {
    provide: PAYMENT_REPOSITORY_TOKEN,
    useClass: PaymentRepositoryMongooseImpl,
  },
];
