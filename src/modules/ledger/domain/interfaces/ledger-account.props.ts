import { LedgerAccountType, LedgerOwnerType } from '../enums';

export interface RestoreLedgerAccountProps {
  id: string;
  code: string;
  type: LedgerAccountType;
  ownerType: LedgerOwnerType;
  ownerId?: string;
  name: string;
  currency: string;
  createdAt: Date;
}
