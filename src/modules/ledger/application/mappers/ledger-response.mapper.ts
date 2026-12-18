import { LedgerAccount, LedgerTransaction } from '../../domain/entity';
import { ILedgerAccountTotals } from '../ports/out';
import { LedgerTransactionStatus } from '../../domain/enums';
import {
  ILedgerAccountBalanceOutput,
  IPostLedgerTransactionOutput,
} from '../outputs';

export class LedgerResponseMapper {
  /** Only called once the transaction is posted. */
  static toPostOutput(
    transaction: LedgerTransaction,
    alreadyPosted: boolean,
  ): IPostLedgerTransactionOutput {
    return {
      transactionId: transaction.id,
      status: LedgerTransactionStatus.POSTED,
      totalAmount: transaction.totalAmount,
      alreadyPosted,
    };
  }

  static toBalanceOutput(
    account: LedgerAccount,
    totals: ILedgerAccountTotals,
  ): ILedgerAccountBalanceOutput {
    return {
      accountCode: account.code,
      accountName: account.name,
      currency: account.currency,
      totalDebits: totals.totalDebits,
      totalCredits: totals.totalCredits,
      balance: totals.totalCredits - totals.totalDebits,
    };
  }
}
