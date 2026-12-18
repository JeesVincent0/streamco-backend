import { LedgerReference } from '../../domain/interfaces';
import {
  LedgerEntryDirection,
  LedgerTransactionType,
} from '../../domain/enums';

export interface IPostLedgerEntryInput {
  /** The account's code, e.g. PLATFORM:RAZORPAY */
  accountCode: string;
  direction: LedgerEntryDirection;
  /** In paisa, a positive whole number */
  amount: number;
}

export interface IPostLedgerTransactionInput {
  type: LedgerTransactionType;
  /** Use one key per real-world event, e.g. wallet-top-up:<paymentId> */
  idempotencyKey: string;
  reference: LedgerReference;
  description?: string;
  entries: IPostLedgerEntryInput[];
}
