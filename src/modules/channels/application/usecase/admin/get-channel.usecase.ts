import { BadRequestError } from '@/shared/errors';
import {
  IChannelRepo,
  IGetChannelUseCase,
  IOwnerWalletBalancePort,
} from '../../ports';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import { GetChannelInput } from '../../inputs';
import { GetChannelUseCaseOutPut } from '../../output';

export class GetChannelUseCase implements IGetChannelUseCase {
  constructor(
    private readonly _getChannelRepo: IChannelRepo,
    private readonly _ownerWallet: IOwnerWalletBalancePort,
  ) {}

  async execute(input: GetChannelInput): Promise<GetChannelUseCaseOutPut> {
    const channel = await this._getChannelRepo.findByChannelId(input.channelId);

    if (!channel) {
      throw new BadRequestError(ERROR_MESSAGES.CHANNEL_NOT_EXISTS);
    }

    const walletBalance = await this._ownerWallet.getBalance(channel.userId);

    return { channel, walletBalance };
  }
}
