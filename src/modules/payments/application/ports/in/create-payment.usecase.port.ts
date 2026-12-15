import { ICreatePaymentInput } from '../../inputs';
import { ICreatePaymentOutput } from '../../outputs';

export interface ICreatePaymentUsecase {
  execute(input: ICreatePaymentInput): Promise<ICreatePaymentOutput>;
}
