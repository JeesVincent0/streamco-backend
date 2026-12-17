import { Inject, Injectable } from '@nestjs/common';
import { type ILogger, LOGGER_TOKEN } from '@/shared/logger';
import { type IWalletRepo } from '../../application/ports';
import { WALLET_REPOSITORY_TOKEN } from '../../application/tokens';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';
import {
  IWalletCreditInput,
  IWalletCreditPort,
} from '@/modules/payments/application/ports';

/** Implements the port that the payments module declares. */
@Injectable()
export class WalletCreditAdapter implements IWalletCreditPort {
  constructor(
    @Inject(WALLET_REPOSITORY_TOKEN) private readonly _walletRepo: IWalletRepo,
    @Inject(LOGGER_TOKEN) private readonly _logger: ILogger,
  ) {}

  async creditOnce(input: IWalletCreditInput): Promise<boolean> {
    const credited = await this._walletRepo.creditOnce(
      input.userId,
      input.amount,
      input.paymentId,
    );

    if (credited) {
      this._logger.log({
        event: LOG_EVENTS.WALLET_CREDITED,
        context: 'WalletCreditAdapter',
        userId: input.userId,
        paymentId: input.paymentId,
        amount: input.amount,
      });
    }

    return credited;
  }
}
