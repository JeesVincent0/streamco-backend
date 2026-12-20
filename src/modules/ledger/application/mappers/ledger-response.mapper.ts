import { LedgerAccount, LedgerTransaction } from '../../domain/entity';
import { ILedgerAccountTotals, ILedgerStatementLine } from '../ports/out';
import { LedgerTransactionStatus } from '../../domain/enums';
import {
  ILedgerStatementLineOutput,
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

  static toStatementLine({
    entry,
    transaction,
  }: ILedgerStatementLine): ILedgerStatementLineOutput {
    return {
      entryId: entry.id,
      transactionId: transaction.id,
      type: transaction.type,
      direction: entry.direction,
      amount: entry.amount.getValue(),
      description: transaction.description ?? null,
      reference: transaction.reference,
      createdAt: entry.createdAt,
    };
  }
}
