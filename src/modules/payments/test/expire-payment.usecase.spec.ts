/* eslint-disable @typescript-eslint/unbound-method -- expect(mock.fn) is the normal Jest pattern */
import { describe, expect, it } from '@jest/globals';
import { PaymentStatus } from '../domain/enums';
import { ExpirePaymentUsecase } from '../application/usecase';
import { GatewayPaymentState } from '../application/ports';
import {
  makePayment,
  mockComplete,
  mockGateway,
  mockRepo,
  resolverFor,
  silentLogger,
} from './payment-test-helpers';

describe('ExpirePaymentUsecase', () => {
  const setup = () => {
    const repo = mockRepo();
    const gateway = mockGateway();
    const complete = mockComplete();
    const usecase = new ExpirePaymentUsecase(
      repo,
      resolverFor(gateway),
      complete,
      silentLogger(),
    );
    return { repo, gateway, complete, usecase };
  };

  it('does nothing when the payment is no longer pending', async () => {
    const { repo, gateway, usecase } = setup();
    repo.findById.mockResolvedValue(
      makePayment({ status: PaymentStatus.SUCCESS }),
    );

    await usecase.execute({ paymentId: 'pay-1' });

    expect(gateway.fetchOrderStatus).not.toHaveBeenCalled();
    expect(repo.markCancelledIfPending).not.toHaveBeenCalled();
  });

  it('credits instead of cancelling when the gateway says it was paid', async () => {
    const { repo, gateway, complete, usecase } = setup();
    repo.findById.mockResolvedValue(makePayment());
    gateway.fetchOrderStatus.mockResolvedValue({
      state: GatewayPaymentState.PAID,
      gatewayPaymentId: 'pay_slow_upi',
      amount: 50000,
    });

    await usecase.execute({ paymentId: 'pay-1' });

    expect(complete.execute).toHaveBeenCalledWith(
      expect.objectContaining({ source: 'expiry', paidAmount: 50000 }),
    );
    expect(repo.markCancelledIfPending).not.toHaveBeenCalled();
  });

  it('cancels the payment and the gateway order when not paid', async () => {
    const { repo, gateway, usecase } = setup();
    repo.findById.mockResolvedValue(makePayment());
    gateway.fetchOrderStatus.mockResolvedValue({
      state: GatewayPaymentState.NOT_PAID,
    });

    await usecase.execute({ paymentId: 'pay-1' });

    expect(repo.markCancelledIfPending).toHaveBeenCalledWith('pay-1');
    expect(gateway.cancelOrder).toHaveBeenCalledWith('order_1');
  });

  it('leaves the gateway alone if verify finished it in the meantime', async () => {
    const { repo, gateway, usecase } = setup();
    repo.findById.mockResolvedValue(makePayment());
    gateway.fetchOrderStatus.mockResolvedValue({
      state: GatewayPaymentState.NOT_PAID,
    });
    repo.markCancelledIfPending.mockResolvedValue(false);

    await usecase.execute({ paymentId: 'pay-1' });

    expect(gateway.cancelOrder).not.toHaveBeenCalled();
  });

  it('lets a gateway error bubble up so BullMQ retries the job', async () => {
    const { repo, gateway, usecase } = setup();
    repo.findById.mockResolvedValue(makePayment());
    gateway.fetchOrderStatus.mockRejectedValue(new Error('timeout'));

    await expect(usecase.execute({ paymentId: 'pay-1' })).rejects.toThrow(
      'timeout',
    );
    expect(repo.markCancelledIfPending).not.toHaveBeenCalled();
  });
});
