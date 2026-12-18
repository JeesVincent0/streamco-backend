export enum LedgerAccountType {
  /** Money arriving from or leaving to a payment gateway (Razorpay, Stripe) */
  PLATFORM_GATEWAY = 'PLATFORM_GATEWAY',
  /** Streamco's own earnings, such as the sponsorship commission */
  PLATFORM_REVENUE = 'PLATFORM_REVENUE',
  /** A user's spendable wallet money */
  USER_WALLET = 'USER_WALLET',
}
