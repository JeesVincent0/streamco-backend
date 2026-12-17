/* eslint-disable @typescript-eslint/unbound-method -- expect(mock.fn) is the normal Jest pattern */
import { describe, expect, it } from '@jest/globals';
import { PaymentGateway } from '../domain/enums';

import { HandlePaymentWebhookUsecase } from '../application/usecase';
import {
  makePayment,
  mockComplete,
  mockGateway,
  mockRepo,
  resolverFor,
  silentLogger,
} from './payment-test-helpers';

describe('HandlePaymentWebhookUsecase', () => {
  const setup = () => {
    const repo = mockRepo();
    const gateway = mockGateway();
    const complete = mockComplete();
    const usecase = new HandlePaymentWebhookUsecase(
      repo,
      resolverFor(gateway),
      complete,
      silentLogger(),
    );
    return { repo, gateway, complete, usecase };
  };

  const input = {
    gateway: PaymentGateway.RAZORPAY,
    rawBody: Buffer.from('{}'),
    signature: 'sig',
  };

  it('rejects a bad signature', async () => {
    const { gateway, usecase } = setup();
    gateway.parseWebhook.mockReturnValue({ signatureValid: false });

    await expect(usecase.execute(input)).rejects.toThrow(
      'Invalid webhook signature',
    );
  });

  it('ignores events we do not act on', async () => {
    const { gateway, repo, usecase } = setup();
    gateway.parseWebhook.mockReturnValue({ signatureValid: true });

    await usecase.execute(input);

    expect(repo.findByGatewayOrderId).not.toHaveBeenCalled();
  });

  it('ignores an order we do not know', async () => {
    const { gateway, repo, complete, usecase } = setup();
    gateway.parseWebhook.mockReturnValue({
      signatureValid: true,
      event: { orderId: 'order_x', gatewayPaymentId: 'pay_x', amount: 100 },
    });
    repo.findByGatewayOrderId.mockResolvedValue(null);

    await usecase.execute(input);

    expect(complete.execute).not.toHaveBeenCalled();
  });

  it('completes the matching payment', async () => {
    const { gateway, repo, complete, usecase } = setup();
    gateway.parseWebhook.mockReturnValue({
      signatureValid: true,
      event: { orderId: 'order_1', gatewayPaymentId: 'pay_abc', amount: 50000 },
    });
    repo.findByGatewayOrderId.mockResolvedValue(makePayment());

    await usecase.execute(input);

    expect(repo.findByGatewayOrderId).toHaveBeenCalledWith(
      PaymentGateway.RAZORPAY,
      'order_1',
    );
    expect(complete.execute).toHaveBeenCalledWith(
      expect.objectContaining({
        gatewayPaymentId: 'pay_abc',
        paidAmount: 50000,
        source: 'webhook:RAZORPAY',
      }),
    );
  });
});
