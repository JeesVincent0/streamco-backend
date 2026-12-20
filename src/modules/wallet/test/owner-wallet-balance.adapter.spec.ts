import { describe, expect, it, jest } from '@jest/globals';
import { IWalletRepo } from '../application/ports';
import { OwnerWalletBalanceAdapter } from '../infrastructure/adapters';

const adapterWith = (wallet: { balance: number } | null) => {
  const findByUserId = jest.fn<(userId: string) => Promise<unknown>>();
  findByUserId.mockResolvedValue(wallet);
  const repo = { findByUserId } as unknown as IWalletRepo;
  return { adapter: new OwnerWalletBalanceAdapter(repo), findByUserId };
};

describe('OwnerWalletBalanceAdapter', () => {
  it('returns the balance in paisa', async () => {
    const { adapter, findByUserId } = adapterWith({ balance: 50050 });
    await expect(adapter.getBalance('owner-1')).resolves.toBe(50050);
    expect(findByUserId).toHaveBeenCalledWith('owner-1');
  });

  it('returns 0 when there is no wallet yet', async () => {
    await expect(adapterWith(null).adapter.getBalance('owner-1')).resolves.toBe(
      0,
    );
  });
});
