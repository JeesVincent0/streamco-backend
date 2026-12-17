/* eslint-disable @typescript-eslint/unbound-method -- expect(mock.fn) is the normal Jest pattern */
import { describe, expect, it } from '@jest/globals';
import { PaymentStatus } from '../domain/enums';
import { CompletePaymentUsecase } from '../application/usecase';
import {
  makePayment,
  mockQueue,
  mockRepo,
  mockWallet,
  silentLogger,
} from './payment-test-helpers';

describe('CompletePaymentUsecase', () => {
  const setup = () => {
    const repo = mockRepo();
    const wallet = mockWallet();
    const queue = mockQueue();
    const usecase = new CompletePaymentUsecase(
      repo,
      wallet,
      queue,
      silentLogger(),
    );
    return { repo, wallet, queue, usecase };
  };

  it('credits the wallet, marks SUCCESS and removes the expiry job', async () => {
    const { repo, wallet, queue, usecase } = setup();

    const result = await usecase.execute({
      payment: makePayment(),
      gatewayPaymentId: 'pay_abc',
      source: 'verify',
    });

    expect(result).toEqual({ completed: true });
    expect(wallet.creditOnce).toHaveBeenCalledWith({
      userId: 'user-1',
      amount: 50000,
      paymentId: 'pay-1',
    });
    expect(repo.markSucceeded).toHaveBeenCalledWith('pay-1', 'pay_abc');
    expect(queue.cancelExpiry).toHaveBeenCalledWith('pay-1');
  });

  it('does nothing for a payment that is already SUCCESS', async () => {
    const { wallet, repo, usecase } = setup();

    const result = await usecase.execute({
      payment: makePayment({ status: PaymentStatus.SUCCESS }),
      gatewayPaymentId: 'pay_abc',
      source: 'webhook',
    });

    expect(result).toEqual({ completed: false });
    expect(wallet.creditOnce).not.toHaveBeenCalled();
    expect(repo.markSucceeded).not.toHaveBeenCalled();
  });

  it('reports not completed when another call already credited and marked it', async () => {
    const { wallet, repo, usecase } = setup();
    wallet.creditOnce.mockResolvedValue(false);
    repo.markSucceeded.mockResolvedValue(false);

    const result = await usecase.execute({
      payment: makePayment(),
      gatewayPaymentId: 'pay_abc',
      source: 'webhook',
    });

    expect(result).toEqual({ completed: false });
  });

  it('finishes the status update when the wallet was credited earlier (crash recovery)', async () => {
    const { wallet, repo, usecase } = setup();
    wallet.creditOnce.mockResolvedValue(false);

    const result = await usecase.execute({
      payment: makePayment(),
      gatewayPaymentId: 'pay_abc',
      source: 'webhook',
    });

    expect(repo.markSucceeded).toHaveBeenCalled();
    expect(result).toEqual({ completed: true });
  });

  it('still credits a CANCELLED payment, because the money was taken', async () => {
    const { wallet, usecase } = setup();

    await usecase.execute({
      payment: makePayment({ status: PaymentStatus.CANCELLED }),
      gatewayPaymentId: 'pay_late',
      source: 'webhook',
    });

    expect(wallet.creditOnce).toHaveBeenCalled();
  });

  it('refuses to credit when the paid amount does not match', async () => {
    const { wallet, repo, usecase } = setup();

    const result = await usecase.execute({
      payment: makePayment({ amount: 50000 }),
      gatewayPaymentId: 'pay_abc',
      paidAmount: 100,
      source: 'webhook',
    });

    expect(result).toEqual({ completed: false });
    expect(wallet.creditOnce).not.toHaveBeenCalled();
    expect(repo.markSucceeded).not.toHaveBeenCalled();
  });
});
