/** Code of a user's wallet account, e.g. USER:<userId>:WALLET */
export const userWalletAccountCode = (userId: string): string =>
  `USER:${userId}:WALLET`;
