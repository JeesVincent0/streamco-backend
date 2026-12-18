import { UniqueIdService } from '@/shared/domain';
import { LEDGER_CURRENCY, SystemLedgerAccountDefinition } from '../constants';
import { LedgerAccountType, LedgerOwnerType } from '../enums';
import { RestoreLedgerAccountProps } from '../interfaces';

/**
 * A place money is held: a gateway, Streamco's earnings, later a user's
 * wallet. The balance is not stored here: it is the sum of the account's
 * entries, so it can always be rebuilt and checked.
 */
export class LedgerAccount {
  private constructor(
    private _id: string,
    private _code: string,
    private _type: LedgerAccountType,
    private _ownerType: LedgerOwnerType,
    private _name: string,
    private _currency: string,
    private _createdAt: Date,
    private _ownerId?: string,
  ) {}

  /** A shared platform account, from the SYSTEM_LEDGER_ACCOUNTS list. */
  public static createSystem(
    definition: SystemLedgerAccountDefinition,
  ): LedgerAccount {
    return new LedgerAccount(
      UniqueIdService.generate(),
      definition.code,
      definition.type,
      LedgerOwnerType.PLATFORM,
      definition.name,
      LEDGER_CURRENCY,
      new Date(),
    );
  }

  public static restore(data: RestoreLedgerAccountProps): LedgerAccount {
    return new LedgerAccount(
      data.id,
      data.code,
      data.type,
      data.ownerType,
      data.name,
      data.currency,
      data.createdAt,
      data.ownerId,
    );
  }

  get id() {
    return this._id;
  }
  /** Unique, readable key, e.g. PLATFORM:RAZORPAY */
  get code() {
    return this._code;
  }
  get type() {
    return this._type;
  }
  get ownerType() {
    return this._ownerType;
  }
  get ownerId() {
    return this._ownerId;
  }
  get name() {
    return this._name;
  }
  get currency() {
    return this._currency;
  }
  get createdAt() {
    return this._createdAt;
  }
}
