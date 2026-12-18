/* eslint-disable @typescript-eslint/unbound-method -- expect(mock.fn) is the normal Jest pattern */
import { describe, expect, it } from '@jest/globals';
import { PaymentGateway, PaymentStatus } from '../domain/enums';
import { CompletePaymentUsecase } from '../application/usecase';
import {
  makePayment,
  mockQueue,
  mockRepo,
  mockLedger,
  mockWallet,
  silentLogger,
} from './payment-test-helpers';

describe('CompletePaymentUsecase', () => {
  const setup = () => {
    const repo = mockRepo();
    const ledger = mockLedger();
    const wallet = mockWallet();
    const queue = mockQueue();
    const usecase = new CompletePaymentUsecase(
      repo,
      ledger,
      wallet,
      queue,
      silentLogger(),
    );
    return { repo, ledger, wallet, queue, usecase };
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
  it('records the top-up in the ledger before crediting the wallet', async () => {
    const { ledger, wallet, usecase } = setup();
    const order: string[] = [];
    ledger.recordTopUp.mockImplementation(() => {
      order.push('ledger');
      return Promise.resolve();
    });
    wallet.creditOnce.mockImplementation(() => {
      order.push('wallet');
      return Promise.resolve(true);
    });

    await usecase.execute({
      payment: makePayment(),
      gatewayPaymentId: 'pay_abc',
      source: 'verify',
    });

    expect(ledger.recordTopUp).toHaveBeenCalledWith({
      paymentId: 'pay-1',
      userId: 'user-1',
      amount: 50000,
      gateway: PaymentGateway.RAZORPAY,
    });
    expect(order).toEqual(['ledger', 'wallet']);
  });

  it('changes nothing else when the ledger fails, so a retry can finish it', async () => {
    const { ledger, wallet, repo, queue, usecase } = setup();
    ledger.recordTopUp.mockRejectedValue(new Error('db down'));

    await expect(
      usecase.execute({
        payment: makePayment(),
        gatewayPaymentId: 'pay_abc',
        source: 'webhook',
      }),
    ).rejects.toThrow('db down');

    expect(wallet.creditOnce).not.toHaveBeenCalled();
    expect(repo.markSucceeded).not.toHaveBeenCalled();
    expect(queue.cancelExpiry).not.toHaveBeenCalled();
  });

  it('does not touch the ledger for an amount mismatch or an already SUCCESS payment', async () => {
    const { ledger, usecase } = setup();

    await usecase.execute({
      payment: makePayment(),
      gatewayPaymentId: 'pay_abc',
      paidAmount: 1,
      source: 'webhook',
    });
    await usecase.execute({
      payment: makePayment({ status: PaymentStatus.SUCCESS }),
      gatewayPaymentId: 'pay_abc',
      source: 'webhook',
    });

    expect(ledger.recordTopUp).not.toHaveBeenCalled();
  });
});
