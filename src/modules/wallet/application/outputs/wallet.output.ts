export interface IWalletOutput {
  /** In paisa */
  balance: number;
  currency: string;
  /** Null when the user has never topped up */
  updatedAt: Date | null;
}
