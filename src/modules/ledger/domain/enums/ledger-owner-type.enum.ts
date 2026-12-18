export enum LedgerOwnerType {
  /** One shared account for the whole platform */
  PLATFORM = 'PLATFORM',
  /** Belongs to one user; `ownerId` is the user's ID */
  USER = 'USER',
}
