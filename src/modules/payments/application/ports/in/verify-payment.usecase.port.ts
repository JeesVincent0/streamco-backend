import { IVerifyPaymentInput } from '../../inputs';
import { IPaymentStatusOutput } from '../../outputs';

export interface IVerifyPaymentUsecase {
  execute(input: IVerifyPaymentInput): Promise<IPaymentStatusOutput>;
}
