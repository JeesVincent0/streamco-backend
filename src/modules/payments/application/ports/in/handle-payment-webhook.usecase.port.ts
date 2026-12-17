import { IHandlePaymentWebhookInput } from '../../inputs';

export interface IHandlePaymentWebhookUsecase {
  execute(input: IHandlePaymentWebhookInput): Promise<void>;
}
