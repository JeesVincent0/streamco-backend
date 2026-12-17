import { IPaymentGateway } from './payment-gateway.port';
import { PaymentGateway } from '../../../domain/enums';

export interface IPaymentGatewayResolver {
  get(gateway: PaymentGateway): IPaymentGateway;
}
