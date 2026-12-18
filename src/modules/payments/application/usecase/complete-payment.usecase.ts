import {
  IPaymentRepo,
  IWalletCreditPort,
  IPaymentExpiryQueue,
  IWalletTopUpLedgerPort,
  ICompletePaymentUsecase,
} from '../ports';

import { ILogger } from '@/shared/logger';
import { ICompletePaymentInput } from '../inputs';
import { ICompletePaymentOutput } from '../outputs';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';

/**
 * The one place a payment becomes SUCCESS and the wallet gets money.
 * Verify, webhooks and the expiry job all call this, so they can run at the
 * same time, or more than once, without recording or crediting twice.
 *
 * Order: ledger, then wallet, then payment status. Each step is safe to
 * repeat, so if the server stops between two steps, the next call (a
 * webhook retry or the expiry job) skips what is done and finishes the rest.
 */
export class CompletePaymentUsecase implements ICompletePaymentUsecase {
  constructor(
    private readonly _paymentRepo: IPaymentRepo,
    private readonly _topUpLedger: IWalletTopUpLedgerPort,
    private readonly _walletCredit: IWalletCreditPort,
    private readonly _expiryQueue: IPaymentExpiryQueue,
    private readonly _logger: ILogger,
  ) {}

  async execute(input: ICompletePaymentInput): Promise<ICompletePaymentOutput> {
    const { payment, gatewayPaymentId, paidAmount, source } = input;

    if (payment.isSuccessful()) {
      this.logAlreadyCompleted(payment.id, source);
      return { completed: false };
    }

    // Never credit a different amount from the one we created the order for.
    if (paidAmount !== undefined && paidAmount !== payment.amount.getValue()) {
      this._logger.error({
        event: LOG_EVENTS.PAYMENT_AMOUNT_MISMATCH,
        context: 'CompletePaymentUsecase',
        paymentId: payment.id,
        expected: payment.amount.getValue(),
        received: paidAmount,
        source,
      });
      return { completed: false };
    }

    // 1. Record the money movement in the ledger: gateway account out, the
    //    user's wallet account in. Keyed by payment ID, recorded only once.
    //    If it fails, nothing else happens and the payment stays as it is.
    await this._topUpLedger.recordTopUp({
      paymentId: payment.id,
      userId: payment.userId,
      amount: payment.amount.getValue(),
      gateway: payment.paymentGateway,
    });

    // 2. Credit the wallet. Keyed by payment ID, so a repeat does nothing.
    const credited = await this._walletCredit.creditOnce({
      userId: payment.userId,
      amount: payment.amount.getValue(),
      paymentId: payment.id,
    });

    // 3. Mark the payment SUCCESS.
    const marked = await this._paymentRepo.markSucceeded(
      payment.id,
      gatewayPaymentId,
    );

    // 4. The 30-minute job is no longer needed.
    await this._expiryQueue.cancelExpiry(payment.id);

    if (!credited && !marked) {
      this.logAlreadyCompleted(payment.id, source);
      return { completed: false };
    }

    this._logger.log({
      event: LOG_EVENTS.PAYMENT_COMPLETED,
      context: 'CompletePaymentUsecase',
      paymentId: payment.id,
      userId: payment.userId,
      amount: payment.amount.getValue(),
      walletCredited: credited,
      source,
    });

    return { completed: true };
  }

  private logAlreadyCompleted(paymentId: string, source: string) {
    this._logger.log({
      event: LOG_EVENTS.PAYMENT_ALREADY_COMPLETED,
      context: 'CompletePaymentUsecase',
      paymentId,
      source,
    });
  }
}
