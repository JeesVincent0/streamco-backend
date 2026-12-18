import { Inject, Injectable } from '@nestjs/common';
import { PaymentGateway } from '@/modules/payments/domain/enums';
import { type IRecordWalletTopUpUsecase } from '../../application/ports';
import { RECORD_WALLET_TOP_UP_USE_CASE_TOKEN } from '../../application/tokens';
import {
  SYSTEM_LEDGER_ACCOUNT_CODE,
  SystemLedgerAccountCode,
} from '../../domain/constants';
import {
  IWalletTopUpLedgerPort,
  IRecordTopUpInLedgerInput,
} from '@/modules/payments/application/ports';

/**
 * Which ledger account the money comes from, per gateway. A Record, so
 * TypeScript fails to compile if a gateway is added without an account.
 */
const GATEWAY_ACCOUNT: Record<PaymentGateway, SystemLedgerAccountCode> = {
  [PaymentGateway.RAZORPAY]: SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY,
  [PaymentGateway.STRIPE]: SYSTEM_LEDGER_ACCOUNT_CODE.STRIPE,
};

/** Implements the port that the payments module declares. */
@Injectable()
export class WalletTopUpLedgerAdapter implements IWalletTopUpLedgerPort {
  constructor(
    @Inject(RECORD_WALLET_TOP_UP_USE_CASE_TOKEN)
    private readonly _recordWalletTopUp: IRecordWalletTopUpUsecase,
  ) {}

  async recordTopUp(input: IRecordTopUpInLedgerInput): Promise<void> {
    await this._recordWalletTopUp.execute({
      paymentId: input.paymentId,
      userId: input.userId,
      amount: input.amount,
      sourceAccountCode: GATEWAY_ACCOUNT[input.gateway],
    });
  }
}
