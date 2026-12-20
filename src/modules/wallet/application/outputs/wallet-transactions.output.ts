import {
  LedgerEntryDirection,
  LedgerTransactionType,
} from '@/modules/ledger/domain/enums';
import { IPagination } from '@/shared/application/output';

export interface IWalletTransactionOutput {
  /** The ledger entry's ID, unique in the list */
  id: string;
  type: LedgerTransactionType;
  /** CREDIT: money came into the wallet. DEBIT: money went out. */
  direction: LedgerEntryDirection;
  /** In paisa, always positive */
  amount: number;
  currency: string;
  description: string | null;
  /** What caused it, e.g. { type: 'PAYMENT', id: <paymentId> } */
  reference: { type: string; id: string };
  createdAt: Date;
}

export interface IWalletTransactionsOutput {
  transactions: IWalletTransactionOutput[];
  pagination: IPagination;
}
