import { BadRequestError } from '@/shared/errors';
import { PaymentGateway } from '../../domain/enums';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import {
  IPaymentGateway,
  IPaymentGatewayResolver,
} from '../../application/ports';

/**
 * Picks the gateway class by name. No if-else: just a lookup.
 * `Record<PaymentGateway, ...>` makes TypeScript fail to compile if a new
 * gateway is added to the enum without a class here.
 */
export class PaymentGatewayResolver implements IPaymentGatewayResolver {
  constructor(
    private readonly _gateways: Record<PaymentGateway, IPaymentGateway>,
  ) {}

  get(gateway: PaymentGateway): IPaymentGateway {
    const found = this._gateways[gateway];
    if (!found) {
      throw new BadRequestError(ERROR_MESSAGES.UNSUPPORTED_PAYMENT_GATEWAY);
    }
    return found;
  }
}
