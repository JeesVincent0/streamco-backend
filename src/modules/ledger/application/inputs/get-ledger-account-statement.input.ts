import {
  LedgerEntryDirection,
  LedgerTransactionType,
} from '../../domain/enums';

export interface IGetLedgerAccountStatementInput {
  accountCode: string;
  page: number;
  limit: number;
  sortBy: 'createdAt' | 'amount';
  order: 'asc' | 'desc';
  direction?: LedgerEntryDirection;
  type?: LedgerTransactionType;
}
