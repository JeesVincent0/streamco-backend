import { jest } from '@jest/globals';
import { ILogger } from '@/shared/logger';
import { Payment } from '../domain/entity';
import { Amount } from '../domain/value-objects';
import { PaymentGateway, PaymentStatus } from '../domain/enums';
import {
  IPaymentRepo,
  IPaymentGateway,
  IWalletCreditPort,
  IWalletTopUpLedgerPort,
  IPaymentExpiryQueue,
  IPaymentGatewayResolver,
  ICompletePaymentUsecase,
} from '../application/ports';

export const silentLogger = (): jest.Mocked<ILogger> => ({
  log: jest.fn<ILogger['log']>(),
  warn: jest.fn<ILogger['warn']>(),
  error: jest.fn<ILogger['error']>(),
  debug: jest.fn<ILogger['debug']>(),
});

export const makePayment = (
  overrides: Partial<{
    status: PaymentStatus;
    userId: string;
    amount: number;
    gateway: PaymentGateway;
    gatewayOrderId: string | undefined;
  }> = {},
): Payment =>
  Payment.restore({
    id: 'pay-1',
    userId: overrides.userId ?? 'user-1',
    amount: Amount.create(overrides.amount ?? 50000),
    paymentGateway: overrides.gateway ?? PaymentGateway.RAZORPAY,
    status: overrides.status ?? PaymentStatus.PENDING,
    gatewayOrderId:
      'gatewayOrderId' in overrides ? overrides.gatewayOrderId : 'order_1',
    createdAt: new Date('2026-01-01T10:00:00Z'),
    updatedAt: new Date('2026-01-01T10:00:00Z'),
  });

type Repo = IPaymentRepo;

export const mockRepo = (): jest.Mocked<Repo> => ({
  save: jest.fn<Repo['save']>((p) => Promise.resolve(p)),
  findById: jest.fn<Repo['findById']>(),
  findByGatewayOrderId: jest.fn<Repo['findByGatewayOrderId']>(),
  findByUser: jest.fn<Repo['findByUser']>(),
  markSucceeded: jest.fn<Repo['markSucceeded']>().mockResolvedValue(true),
  markCancelledIfPending: jest
    .fn<Repo['markCancelledIfPending']>()
    .mockResolvedValue(true),
});

export const mockWallet = (): jest.Mocked<IWalletCreditPort> => ({
  creditOnce: jest
    .fn<IWalletCreditPort['creditOnce']>()
    .mockResolvedValue(true),
});

export const mockLedger = (): jest.Mocked<IWalletTopUpLedgerPort> => ({
  recordTopUp: jest
    .fn<IWalletTopUpLedgerPort['recordTopUp']>()
    .mockResolvedValue(undefined),
});

export const mockQueue = (): jest.Mocked<IPaymentExpiryQueue> => ({
  scheduleExpiry: jest
    .fn<IPaymentExpiryQueue['scheduleExpiry']>()
    .mockResolvedValue(undefined),
  cancelExpiry: jest
    .fn<IPaymentExpiryQueue['cancelExpiry']>()
    .mockResolvedValue(undefined),
});

type Gateway = IPaymentGateway;

export const mockGateway = (): jest.Mocked<Gateway> => ({
  gateway: PaymentGateway.RAZORPAY,
  createOrder: jest.fn<Gateway['createOrder']>(),
  verifyPayment: jest.fn<Gateway['verifyPayment']>(),
  fetchOrderStatus: jest.fn<Gateway['fetchOrderStatus']>(),
  parseWebhook: jest.fn<Gateway['parseWebhook']>(),
  cancelOrder: jest.fn<Gateway['cancelOrder']>().mockResolvedValue(undefined),
});

export const mockComplete = (): jest.Mocked<ICompletePaymentUsecase> => ({
  execute: jest
    .fn<ICompletePaymentUsecase['execute']>()
    .mockResolvedValue({ completed: true }),
});

export const resolverFor = (
  gateway: IPaymentGateway,
): IPaymentGatewayResolver => ({ get: () => gateway });
