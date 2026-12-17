import { describe, expect, it } from '@jest/globals';
import { ConfigService } from '@nestjs/config';
import { GatewayPaymentState } from '../application/ports';
import { hmacSha256Hex, RazorpayGateway } from '../infrastructure/adapters';

describe('RazorpayGateway', () => {
  const env: Record<string, string> = {
    RAZORPAY_KEY_ID: 'rzp_test_key',
    RAZORPAY_KEY_SECRET: 'key-secret',
    RAZORPAY_WEBHOOK_SECRET: 'webhook-secret',
  };
  const config = { get: (key: string) => env[key] } as ConfigService;
  const gateway = new RazorpayGateway(config);

  describe('verifyPayment', () => {
    const validSignature = hmacSha256Hex('order_1|pay_1', 'key-secret');

    it('accepts the signature Razorpay would send', async () => {
      const result = await gateway.verifyPayment({
        orderId: 'order_1',
        gatewayPaymentId: 'pay_1',
        signature: validSignature,
      });

      expect(result).toEqual({
        state: GatewayPaymentState.PAID,
        gatewayPaymentId: 'pay_1',
      });
    });

    it('rejects a signature for a different order', async () => {
      const result = await gateway.verifyPayment({
        orderId: 'order_2',
        gatewayPaymentId: 'pay_1',
        signature: validSignature,
      });

      expect(result.state).toBe(GatewayPaymentState.INVALID);
    });

    it('rejects missing fields', async () => {
      const result = await gateway.verifyPayment({ orderId: 'order_1' });
      expect(result.state).toBe(GatewayPaymentState.INVALID);
    });
  });

  describe('parseWebhook', () => {
    const body = (event: string) =>
      Buffer.from(
        JSON.stringify({
          event,
          payload: {
            payment: {
              entity: {
                id: 'pay_1',
                order_id: 'order_1',
                amount: 50000,
                status: 'captured',
              },
            },
          },
        }),
      );
    const sign = (raw: Buffer) => hmacSha256Hex(raw, 'webhook-secret');

    it('reads a payment.captured event with a valid signature', () => {
      const raw = body('payment.captured');

      expect(gateway.parseWebhook(raw, sign(raw))).toEqual({
        signatureValid: true,
        event: { orderId: 'order_1', gatewayPaymentId: 'pay_1', amount: 50000 },
      });
    });

    it('rejects a body that was changed after signing', () => {
      const raw = body('payment.captured');
      const tampered = Buffer.from(raw.toString().replace('50000', '99999'));

      expect(gateway.parseWebhook(tampered, sign(raw))).toEqual({
        signatureValid: false,
      });
    });

    it('accepts but ignores events we do not act on', () => {
      const raw = body('payment.failed');

      expect(gateway.parseWebhook(raw, sign(raw))).toEqual({
        signatureValid: true,
      });
    });
  });
});
