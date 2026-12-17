/* eslint-disable @typescript-eslint/unbound-method -- expect(mock.fn) is the normal Jest pattern */
import { describe, expect, it } from '@jest/globals';
import { BadRequestError } from '@/shared/errors';
import { PaymentStatus } from '../domain/enums';
import { GatewayPaymentState } from '../application/ports';
import { VerifyPaymentUsecase } from '../application/usecase';
import {
  makePayment,
  mockComplete,
  mockGateway,
  mockRepo,
  resolverFor,
  silentLogger,
} from './payment-test-helpers';

describe('VerifyPaymentUsecase', () => {
  const setup = () => {
    const repo = mockRepo();
    const gateway = mockGateway();
    const complete = mockComplete();
    const usecase = new VerifyPaymentUsecase(
      repo,
      resolverFor(gateway),
      complete,
      silentLogger(),
    );
    return { repo, gateway, complete, usecase };
  };

  const input = {
    userId: 'user-1',
    paymentId: 'pay-1',
    razorpayPaymentId: 'pay_abc',
    razorpaySignature: 'a'.repeat(64),
  };

  it("rejects another user's payment with 'not found'", async () => {
    const { repo, usecase } = setup();
    repo.findById.mockResolvedValue(makePayment({ userId: 'someone-else' }));

    await expect(usecase.execute(input)).rejects.toBeInstanceOf(
      BadRequestError,
    );
  });

  it('rejects a bad signature', async () => {
    const { repo, gateway, complete, usecase } = setup();
    repo.findById.mockResolvedValue(makePayment());
    gateway.verifyPayment.mockResolvedValue({
      state: GatewayPaymentState.INVALID,
    });

    await expect(usecase.execute(input)).rejects.toThrow(
      'Payment could not be verified',
    );
    expect(complete.execute).not.toHaveBeenCalled();
  });

  it('completes the payment when the gateway confirms it', async () => {
    const { repo, gateway, complete, usecase } = setup();
    repo.findById
      .mockResolvedValueOnce(makePayment())
      .mockResolvedValueOnce(makePayment({ status: PaymentStatus.SUCCESS }));
    gateway.verifyPayment.mockResolvedValue({
      state: GatewayPaymentState.PAID,
      gatewayPaymentId: 'pay_abc',
    });

    const result = await usecase.execute(input);

    expect(gateway.verifyPayment).toHaveBeenCalledWith({
      orderId: 'order_1',
      gatewayPaymentId: 'pay_abc',
      signature: 'a'.repeat(64),
    });
    expect(complete.execute).toHaveBeenCalledWith(
      expect.objectContaining({
        gatewayPaymentId: 'pay_abc',
        source: 'verify',
      }),
    );
    expect(result.status).toBe(PaymentStatus.SUCCESS);
  });

  it('returns PENDING without completing when not paid yet', async () => {
    const { repo, gateway, complete, usecase } = setup();
    repo.findById.mockResolvedValue(makePayment());
    gateway.verifyPayment.mockResolvedValue({
      state: GatewayPaymentState.NOT_PAID,
    });

    const result = await usecase.execute(input);

    expect(result.status).toBe(PaymentStatus.PENDING);
    expect(complete.execute).not.toHaveBeenCalled();
  });

  it('skips the gateway when the payment is already SUCCESS', async () => {
    const { repo, gateway, usecase } = setup();
    repo.findById.mockResolvedValue(
      makePayment({ status: PaymentStatus.SUCCESS }),
    );

    const result = await usecase.execute(input);

    expect(gateway.verifyPayment).not.toHaveBeenCalled();
    expect(result.status).toBe(PaymentStatus.SUCCESS);
  });
});
