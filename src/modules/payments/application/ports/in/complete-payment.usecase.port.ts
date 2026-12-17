import { ICompletePaymentInput } from '../../inputs';
import { ICompletePaymentOutput } from '../../outputs';

export interface ICompletePaymentUsecase {
  execute(input: ICompletePaymentInput): Promise<ICompletePaymentOutput>;
}
