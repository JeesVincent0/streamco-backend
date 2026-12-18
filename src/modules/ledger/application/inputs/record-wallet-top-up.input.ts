export interface IRecordWalletTopUpInput {
  paymentId: string;
  userId: string;
  /** In paisa */
  amount: number;
  /** Where the money came from, e.g. PLATFORM:RAZORPAY */
  sourceAccountCode: string;
}
