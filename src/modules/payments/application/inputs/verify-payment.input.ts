export interface IVerifyPaymentInput {
  userId: string;
  paymentId: string;
  /** Razorpay only */
  razorpayPaymentId?: string;
  /** Razorpay only */
  razorpaySignature?: string;
}
