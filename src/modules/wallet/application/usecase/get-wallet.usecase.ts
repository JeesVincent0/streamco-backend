import { IGetWalletInput } from '../inputs';
import { IWalletOutput } from '../outputs';
import { WalletResponseMapper } from '../mappers';
import { IGetWalletUsecase, IWalletRepo } from '../ports';

export class GetWalletUsecase implements IGetWalletUsecase {
  constructor(private readonly _walletRepo: IWalletRepo) {}

  async execute(input: IGetWalletInput): Promise<IWalletOutput> {
    const wallet = await this._walletRepo.findByUserId(input.userId);
    return WalletResponseMapper.toWalletOutput(wallet);
  }
}
