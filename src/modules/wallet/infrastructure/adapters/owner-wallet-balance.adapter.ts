import { Inject, Injectable } from '@nestjs/common';
import { type IWalletRepo } from '../../application/ports';
import { WALLET_REPOSITORY_TOKEN } from '../../application/tokens';
import { IOwnerWalletBalancePort } from '@/modules/channels/application/ports';

/** Implements the port that the channels module declares. */
@Injectable()
export class OwnerWalletBalanceAdapter implements IOwnerWalletBalancePort {
  constructor(
    @Inject(WALLET_REPOSITORY_TOKEN) private readonly _walletRepo: IWalletRepo,
  ) {}

  async getBalance(userId: string): Promise<number> {
    const wallet = await this._walletRepo.findByUserId(userId);
    return wallet?.balance ?? 0;
  }
}
