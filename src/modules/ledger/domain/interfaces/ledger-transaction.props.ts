import { LedgerEntry } from '../entity/ledger-entry.entity';
import { CreateLedgerEntryProps } from './ledger-entry.props';
import { LedgerTransactionStatus, LedgerTransactionType } from '../enums';

/** What the transaction is about, for example a payment. */
export interface LedgerReference {
  type: string;
  id: string;
}

export interface CreateLedgerTransactionProps {
  type: LedgerTransactionType;
  /** Same key twice = same transaction. Makes posting safe to repeat. */
  idempotencyKey: string;
  reference: LedgerReference;
  description?: string;
  entries: CreateLedgerEntryProps[];
}

export interface RestoreLedgerTransactionProps {
  id: string;
  type: LedgerTransactionType;
  idempotencyKey: string;
  reference: LedgerReference;
  description?: string;
  status: LedgerTransactionStatus;
  /** Sum of the debits (equal to the sum of the credits), in paisa */
  totalAmount: number;
  entries: LedgerEntry[];
  createdAt: Date;
  postedAt?: Date;
}
