import { LedgerAmount } from '../value-objects';
import { LedgerEntryDirection } from '../enums';
import { RestoreLedgerEntryProps } from '../interfaces';

/** One line of a transaction. Never changed or deleted once saved. */
export class LedgerEntry {
  private constructor(
    private readonly _id: string,
    private readonly _transactionId: string,
    private readonly _accountId: string,
    private readonly _direction: LedgerEntryDirection,
    private readonly _amount: LedgerAmount,
    private readonly _createdAt: Date,
  ) {}

  public static restore(data: RestoreLedgerEntryProps): LedgerEntry {
    return new LedgerEntry(
      data.id,
      data.transactionId,
      data.accountId,
      data.direction,
      data.amount,
      data.createdAt,
    );
  }

  public isDebit(): boolean {
    return this._direction === LedgerEntryDirection.DEBIT;
  }

  get id() {
    return this._id;
  }
  get transactionId() {
    return this._transactionId;
  }
  get accountId() {
    return this._accountId;
  }
  get direction() {
    return this._direction;
  }
  get amount() {
    return this._amount;
  }
  get createdAt() {
    return this._createdAt;
  }
}
