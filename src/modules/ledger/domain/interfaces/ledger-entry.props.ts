import { LedgerAmount } from '../value-objects';
import { LedgerEntryDirection } from '../enums';

export interface CreateLedgerEntryProps {
  accountId: string;
  direction: LedgerEntryDirection;
  amount: LedgerAmount;
}

export interface RestoreLedgerEntryProps extends CreateLedgerEntryProps {
  id: string;
  transactionId: string;
  createdAt: Date;
}
