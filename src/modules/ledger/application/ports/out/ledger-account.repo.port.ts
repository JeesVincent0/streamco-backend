import { LedgerAccount } from '../../../domain/entity';

export interface ICreateIfMissingResult<T> {
  /** The stored document: the new one, or the one that was already there */
  value: T;
  created: boolean;
}

export interface ILedgerAccountRepo {
  findByCode(code: string): Promise<LedgerAccount | null>;
  findByCodes(codes: string[]): Promise<LedgerAccount[]>;

  /**
   * Inserts the account only if no account has its code, in one atomic step.
   * Safe when two servers start at the same time.
   */
  createIfMissing(
    account: LedgerAccount,
  ): Promise<ICreateIfMissingResult<LedgerAccount>>;
}
