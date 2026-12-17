import { IWalletOutput } from '../outputs';
import { Wallet } from '../../domain/entity';
import { PAYMENT_CURRENCY } from '@/modules/payments/domain/constants';

export class WalletResponseMapper {
  static toWalletOutput(wallet: Wallet | null): IWalletOutput {
    return {
      balance: wallet?.balance ?? 0,
      currency: PAYMENT_CURRENCY,
      updatedAt: wallet?.updatedAt ?? null,
    };
  }
}
