export interface IWalletCreditInput {
  userId: string;
  /** In paisa */
  amount: number;
  /** Used as the idempotency key: one payment credits a wallet only once */
  paymentId: string;
}

/**
 * Declared by payments, implemented and exported by the wallet module.
 */
export interface IWalletCreditPort {
  /** Returns false when this payment was already credited. */
  creditOnce(input: IWalletCreditInput): Promise<boolean>;
}
