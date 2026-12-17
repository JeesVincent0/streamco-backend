import { IGetWalletInput } from '../../inputs';
import { IWalletOutput } from '../../outputs';

export interface IGetWalletUsecase {
  execute(input: IGetWalletInput): Promise<IWalletOutput>;
}
