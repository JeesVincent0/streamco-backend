import {
  LedgerEntryDirection,
  LedgerTransactionType,
} from '@/modules/ledger/domain/enums';

export interface IGetWalletTransactionsInput {
  userId: string;
  page: number;
  limit: number;
  sortBy: 'createdAt' | 'amount';
  order: 'asc' | 'desc';
  direction?: LedgerEntryDirection;
  type?: LedgerTransactionType;
}
