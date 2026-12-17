import { IExpirePaymentInput } from '../../inputs';

export interface IExpirePaymentUsecase {
  execute(input: IExpirePaymentInput): Promise<void>;
}
