import { IsOptional, IsString, IsUUID, Matches } from 'class-validator';

export class VerifyPaymentDto {
  /** Our payment ID, returned by POST /payments/top-up */
  @IsUUID('4')
  paymentId!: string;

  /** Razorpay only: `razorpay_payment_id` from checkout */
  @IsOptional()
  @IsString()
  @Matches(/^pay_[A-Za-z0-9]{1,40}$/, {
    message: 'razorpayPaymentId must look like pay_XXXXXXXX',
  })
  razorpayPaymentId?: string;

  /** Razorpay only: `razorpay_signature` from checkout (64 hex characters) */
  @IsOptional()
  @IsString()
  @Matches(/^[a-f0-9]{64}$/, {
    message: 'razorpaySignature must be 64 hexadecimal characters',
  })
  razorpaySignature?: string;
}
