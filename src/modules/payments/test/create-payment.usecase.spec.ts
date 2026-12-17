/* eslint-disable @typescript-eslint/unbound-method -- expect(mock.fn) is the normal Jest pattern */
import { describe, expect, it } from '@jest/globals';
import { PaymentGateway, PaymentStatus } from '../domain/enums';
import { CreatePaymentUsecase } from '../application/usecase';
import {
  mockGateway,
  mockQueue,
  mockRepo,
  resolverFor,
  silentLogger,
} from './payment-test-helpers';

describe('CreatePaymentUsecase', () => {
  const setup = () => {
    const repo = mockRepo();
    const gateway = mockGateway();
    const queue = mockQueue();
    const usecase = new CreatePaymentUsecase(
      repo,
      resolverFor(gateway),
      queue,
      silentLogger(),
    );
    return { repo, gateway, queue, usecase };
  };

  const input = {
    userId: 'user-1',
    amount: 50000,
    paymentGateway: PaymentGateway.RAZORPAY,
  };

  it('saves PENDING, creates the order, saves the order ID and schedules expiry', async () => {
    const { repo, gateway, queue, usecase } = setup();
    gateway.createOrder.mockResolvedValue({
      orderId: 'order_1',
      checkout: { keyId: 'rzp_test_key' },
    });

    const result = await usecase.execute(input);

    expect(repo.save).toHaveBeenCalledTimes(2);
    expect(gateway.createOrder).toHaveBeenCalledWith({
      paymentId: result.id,
      amount: 50000,
      currency: 'INR',
    });
    expect(queue.scheduleExpiry).toHaveBeenCalledWith(
      result.id,
      result.expiresAt,
    );
    expect(result).toMatchObject({
      status: PaymentStatus.PENDING,
      gatewayOrderId: 'order_1',
      checkout: { keyId: 'rzp_test_key' },
      currency: 'INR',
    });
    expect(result.expiresAt.getTime() - result.createdAt.getTime()).toBe(
      30 * 60 * 1000,
    );
  });

  it('cancels the payment and does not schedule expiry when the gateway fails', async () => {
    const { repo, gateway, queue, usecase } = setup();
    gateway.createOrder.mockRejectedValue(new Error('network'));

    await expect(usecase.execute(input)).rejects.toThrow(
      'Could not start the payment, try again',
    );

    const lastSaved = repo.save.mock.calls.at(-1)?.[0];
    expect(lastSaved?.status).toBe(PaymentStatus.CANCELLED);
    expect(queue.scheduleExpiry).not.toHaveBeenCalled();
  });
});
