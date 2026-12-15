import { IsEnum, IsInt, Max, Min } from 'class-validator';
import { PaymentGateway } from '../../domain/enums';

export class CreatePaymentDto {
  /** In paisa */
  @IsInt()
  @Min(1)
  @Max(Number.MAX_SAFE_INTEGER)
  amount!: number;

  @IsEnum(PaymentGateway)
  paymentGateway!: PaymentGateway;
}
