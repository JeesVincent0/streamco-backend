import { Wallet } from '../../../domain/entity';

export interface IWalletRepo {
  findByUserId(userId: string): Promise<Wallet | null>;

  /**
   * Adds `amount` to the user's balance in one atomic update, only if this
   * payment was not credited before. Creates the wallet if needed.
   * Returns false when the payment was already credited.
   */
  creditOnce(
    userId: string,
    amount: number,
    paymentId: string,
  ): Promise<boolean>;
}
