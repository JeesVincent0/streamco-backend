export interface IPaymentExpiryQueue {
  scheduleExpiry(paymentId: string, expiresAt: Date): Promise<void>;
  cancelExpiry(paymentId: string): Promise<void>;
}
