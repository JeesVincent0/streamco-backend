import {
  PAYMENT_REPOSITORY_TOKEN,
  WALLET_CREDIT_PORT_TOKEN,
  WALLET_TOP_UP_LEDGER_PORT_TOKEN,
  PAYMENT_EXPIRY_QUEUE_TOKEN,
  CREATE_PAYMENT_USE_CASE_TOKEN,
  VERIFY_PAYMENT_USE_CASE_TOKEN,
  EXPIRE_PAYMENT_USE_CASE_TOKEN,
  PAYMENT_GATEWAY_RESOLVER_TOKEN,
  COMPLETE_PAYMENT_USE_CASE_TOKEN,
  HANDLE_PAYMENT_WEBHOOK_USE_CASE_TOKEN,
  GET_TRANSACTION_HISTORY_USE_CASE_TOKEN,
} from '../application/tokens';

import {
  IPaymentRepo,
  IWalletCreditPort,
  IPaymentExpiryQueue,
  IWalletTopUpLedgerPort,
  IPaymentGatewayResolver,
  ICompletePaymentUsecase,
} from '../application/ports';

import {
  CreatePaymentUsecase,
  VerifyPaymentUsecase,
  ExpirePaymentUsecase,
  CompletePaymentUsecase,
  HandlePaymentWebhookUsecase,
  GetTransactionHistoryUsecase,
} from '../application/usecase';

import {
  StripeGateway,
  RazorpayGateway,
  PaymentGatewayResolver,
} from '../infrastructure/adapters';

import { Provider } from '@nestjs/common';
import { ILogger, LOGGER_TOKEN } from '@/shared/logger';
import { PaymentRepositoryMongooseImpl } from '../infrastructure/repository';
import {
  BullMQPaymentQueue,
  PaymentQueueWorker,
  paymentQueueProvider,
} from '../infrastructure/queue';

export const paymentProviders: Provider[] = [
  // Use cases
  {
    provide: CREATE_PAYMENT_USE_CASE_TOKEN,
    useFactory: (
      paymentRepo: IPaymentRepo,
      gatewayResolver: IPaymentGatewayResolver,
      expiryQueue: IPaymentExpiryQueue,
      logger: ILogger,
    ) => {
      return new CreatePaymentUsecase(
        paymentRepo,
        gatewayResolver,
        expiryQueue,
        logger,
      );
    },
    inject: [
      PAYMENT_REPOSITORY_TOKEN,
      PAYMENT_GATEWAY_RESOLVER_TOKEN,
      PAYMENT_EXPIRY_QUEUE_TOKEN,
      LOGGER_TOKEN,
    ],
  },

  {
    provide: COMPLETE_PAYMENT_USE_CASE_TOKEN,
    useFactory: (
      paymentRepo: IPaymentRepo,
      topUpLedger: IWalletTopUpLedgerPort,
      walletCredit: IWalletCreditPort,
      expiryQueue: IPaymentExpiryQueue,
      logger: ILogger,
    ) => {
      return new CompletePaymentUsecase(
        paymentRepo,
        topUpLedger,
        walletCredit,
        expiryQueue,
        logger,
      );
    },
    inject: [
      PAYMENT_REPOSITORY_TOKEN,
      WALLET_TOP_UP_LEDGER_PORT_TOKEN,
      WALLET_CREDIT_PORT_TOKEN,
      PAYMENT_EXPIRY_QUEUE_TOKEN,
      LOGGER_TOKEN,
    ],
  },

  {
    provide: VERIFY_PAYMENT_USE_CASE_TOKEN,
    useFactory: (
      paymentRepo: IPaymentRepo,
      gatewayResolver: IPaymentGatewayResolver,
      completePayment: ICompletePaymentUsecase,
      logger: ILogger,
    ) => {
      return new VerifyPaymentUsecase(
        paymentRepo,
        gatewayResolver,
        completePayment,
        logger,
      );
    },
    inject: [
      PAYMENT_REPOSITORY_TOKEN,
      PAYMENT_GATEWAY_RESOLVER_TOKEN,
      COMPLETE_PAYMENT_USE_CASE_TOKEN,
      LOGGER_TOKEN,
    ],
  },

  {
    provide: HANDLE_PAYMENT_WEBHOOK_USE_CASE_TOKEN,
    useFactory: (
      paymentRepo: IPaymentRepo,
      gatewayResolver: IPaymentGatewayResolver,
      completePayment: ICompletePaymentUsecase,
      logger: ILogger,
    ) => {
      return new HandlePaymentWebhookUsecase(
        paymentRepo,
        gatewayResolver,
        completePayment,
        logger,
      );
    },
    inject: [
      PAYMENT_REPOSITORY_TOKEN,
      PAYMENT_GATEWAY_RESOLVER_TOKEN,
      COMPLETE_PAYMENT_USE_CASE_TOKEN,
      LOGGER_TOKEN,
    ],
  },

  {
    provide: EXPIRE_PAYMENT_USE_CASE_TOKEN,
    useFactory: (
      paymentRepo: IPaymentRepo,
      gatewayResolver: IPaymentGatewayResolver,
      completePayment: ICompletePaymentUsecase,
      logger: ILogger,
    ) => {
      return new ExpirePaymentUsecase(
        paymentRepo,
        gatewayResolver,
        completePayment,
        logger,
      );
    },
    inject: [
      PAYMENT_REPOSITORY_TOKEN,
      PAYMENT_GATEWAY_RESOLVER_TOKEN,
      COMPLETE_PAYMENT_USE_CASE_TOKEN,
      LOGGER_TOKEN,
    ],
  },

  {
    provide: GET_TRANSACTION_HISTORY_USE_CASE_TOKEN,
    useFactory: (paymentRepo: IPaymentRepo) => {
      return new GetTransactionHistoryUsecase(paymentRepo);
    },
    inject: [PAYMENT_REPOSITORY_TOKEN],
  },

  // Gateways: add a new one here and in the PaymentGateway enum.
  RazorpayGateway,
  StripeGateway,
  {
    provide: PAYMENT_GATEWAY_RESOLVER_TOKEN,
    useFactory: (razorpay: RazorpayGateway, stripe: StripeGateway) => {
      return new PaymentGatewayResolver({
        RAZORPAY: razorpay,
        STRIPE: stripe,
      });
    },
    inject: [RazorpayGateway, StripeGateway],
  },

  // Persistence and queue
  {
    provide: PAYMENT_REPOSITORY_TOKEN,
    useClass: PaymentRepositoryMongooseImpl,
  },
  paymentQueueProvider,
  {
    provide: PAYMENT_EXPIRY_QUEUE_TOKEN,
    useClass: BullMQPaymentQueue,
  },
  PaymentQueueWorker,
];
