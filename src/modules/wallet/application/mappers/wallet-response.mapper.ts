import { IWalletOutput, IWalletTransactionOutput } from '../outputs';
import { Wallet } from '../../domain/entity';
import { LEDGER_CURRENCY } from '@/modules/ledger/domain/constants';
import { PAYMENT_CURRENCY } from '@/modules/payments/domain/constants';
import { ILedgerStatementLineOutput } from '@/modules/ledger/application/outputs';

export class WalletResponseMapper {
  static toWalletOutput(wallet: Wallet | null): IWalletOutput {
    return {
      balance: wallet?.balance ?? 0,
      currency: PAYMENT_CURRENCY,
      updatedAt: wallet?.updatedAt ?? null,
    };
  }

  static toTransactionOutput(
    line: ILedgerStatementLineOutput,
  ): IWalletTransactionOutput {
    return {
      id: line.entryId,
      type: line.type,
      direction: line.direction,
      amount: line.amount,
      currency: LEDGER_CURRENCY,
      description: line.description,
      reference: line.reference,
      createdAt: line.createdAt,
    };
  }
}
