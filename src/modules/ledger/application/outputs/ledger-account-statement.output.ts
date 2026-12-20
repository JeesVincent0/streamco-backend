import { IPagination } from '@/shared/application/output';
import { LedgerReference } from '../../domain/interfaces';
import {
  LedgerEntryDirection,
  LedgerTransactionType,
} from '../../domain/enums';

/** One entry of the account, with what its transaction was about. */
export interface ILedgerStatementLineOutput {
  entryId: string;
  transactionId: string;
  type: LedgerTransactionType;
  direction: LedgerEntryDirection;
  /** In paisa, always positive */
  amount: number;
  description: string | null;
  reference: LedgerReference;
  createdAt: Date;
}

export interface ILedgerAccountStatementOutput {
  lines: ILedgerStatementLineOutput[];
  pagination: IPagination;
}
