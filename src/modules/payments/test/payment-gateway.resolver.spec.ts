import { describe, expect, it } from '@jest/globals';
import { PaymentGateway } from '../domain/enums';
import { BadRequestError } from '@/shared/errors';
import { mockGateway } from './payment-test-helpers';
import { PaymentGatewayResolver } from '../infrastructure/adapters';

describe('PaymentGatewayResolver', () => {
  const razorpay = mockGateway();
  const stripe = { ...mockGateway(), gateway: PaymentGateway.STRIPE };
  const resolver = new PaymentGatewayResolver({
    RAZORPAY: razorpay,
    STRIPE: stripe,
  });

  it('returns the class for each gateway name', () => {
    expect(resolver.get(PaymentGateway.RAZORPAY)).toBe(razorpay);
    expect(resolver.get(PaymentGateway.STRIPE)).toBe(stripe);
  });

  it('rejects an unknown gateway', () => {
    expect(() => resolver.get('PAYPAL' as PaymentGateway)).toThrow(
      BadRequestError,
    );
  });
});
