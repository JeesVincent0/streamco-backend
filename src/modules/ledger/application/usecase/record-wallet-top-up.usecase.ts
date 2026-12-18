import {
  ILedgerAccountRepo,
  IRecordWalletTopUpUsecase,
  IPostLedgerTransactionUsecase,
} from '../ports';

import { ILogger } from '@/shared/logger';
import { IRecordWalletTopUpInput } from '../inputs';
import { LedgerAccount } from '../../domain/entity';
import { IPostLedgerTransactionOutput } from '../outputs';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';
import {
  LedgerEntryDirection,
  LedgerTransactionType,
} from '../../domain/enums';

/**
 * A successful top-up: money goes out of the gateway account and into the
 * user's wallet account. One transaction, two entries, same amount.
 */
export class RecordWalletTopUpUsecase implements IRecordWalletTopUpUsecase {
  constructor(
    private readonly _accountRepo: ILedgerAccountRepo,
    private readonly _postTransaction: IPostLedgerTransactionUsecase,
    private readonly _logger: ILogger,
  ) {}

  async execute(
    input: IRecordWalletTopUpInput,
  ): Promise<IPostLedgerTransactionOutput> {
    // First money movement for this user: create their wallet account.
    const { value: walletAccount, created } =
      await this._accountRepo.createIfMissing(
        LedgerAccount.createUserWallet(input.userId),
      );

    if (created) {
      this._logger.log({
        event: LOG_EVENTS.LEDGER_USER_ACCOUNT_CREATED,
        context: 'RecordWalletTopUpUsecase',
        userId: input.userId,
        code: walletAccount.code,
      });
    }

    return this._postTransaction.execute({
      type: LedgerTransactionType.WALLET_TOP_UP,
      // One key per payment: verify, webhook and expiry can all call this.
      idempotencyKey: `wallet-top-up:${input.paymentId}`,
      reference: { type: 'PAYMENT', id: input.paymentId },
      description: 'Wallet top-up',
      entries: [
        {
          accountCode: input.sourceAccountCode,
          direction: LedgerEntryDirection.DEBIT,
          amount: input.amount,
        },
        {
          accountCode: walletAccount.code,
          direction: LedgerEntryDirection.CREDIT,
          amount: input.amount,
        },
      ],
    });
  }
}
