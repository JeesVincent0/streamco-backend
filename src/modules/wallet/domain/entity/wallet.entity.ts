import { RestoreWalletProps } from '../interfaces';

/**
 * A user's wallet. The balance only changes through an atomic credit in the
 * repository (never read-modify-save), so it is read-only here.
 * A wallet document is created on the first credit.
 */
export class Wallet {
  private constructor(
    private _id: string,
    private _userId: string,
    private _balance: number,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  public static restore(data: RestoreWalletProps): Wallet {
    return new Wallet(
      data.id,
      data.userId,
      data.balance,
      data.createdAt,
      data.updatedAt,
    );
  }

  get id() {
    return this._id;
  }
  get userId() {
    return this._userId;
  }
  /** In paisa */
  get balance() {
    return this._balance;
  }
  get createdAt() {
    return this._createdAt;
  }
  get updatedAt() {
    return this._updatedAt;
  }
}
