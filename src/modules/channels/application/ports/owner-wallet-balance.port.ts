/** Implemented by the wallet module. */
export interface IOwnerWalletBalancePort {
  /** The user's balance in paisa, or 0 when there is no wallet yet. */
  getBalance(userId: string): Promise<number>;
}
