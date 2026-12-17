import { describe, expect, it, jest } from '@jest/globals';
import { Model } from 'mongoose';
import { WalletDocument } from '../infrastructure/schema';
import { WalletRepositoryMongooseImpl } from '../infrastructure/repository';

type UpdateResult = { modifiedCount: number; upsertedCount: number };

const duplicateKey = Object.assign(new Error('E11000'), { code: 11000 });

const repoWith = (...results: Array<UpdateResult | Error>) => {
  const updateOne = jest.fn<(...args: unknown[]) => Promise<UpdateResult>>();
  for (const r of results) {
    if (r instanceof Error) updateOne.mockRejectedValueOnce(r);
    else updateOne.mockResolvedValueOnce(r);
  }
  const model = { updateOne } as unknown as Model<WalletDocument>;
  return { repo: new WalletRepositoryMongooseImpl(model), updateOne };
};

describe('WalletRepositoryMongooseImpl.creditOnce', () => {
  it('creates the wallet on the first credit', async () => {
    const { repo, updateOne } = repoWith({
      modifiedCount: 0,
      upsertedCount: 1,
    });

    await expect(repo.creditOnce('user-1', 50000, 'pay-1')).resolves.toBe(true);

    const [filter, update, options] = updateOne.mock.calls[0];
    expect(filter).toEqual({
      userId: 'user-1',
      creditedPaymentIds: { $ne: 'pay-1' },
    });
    expect(update).toMatchObject({
      $inc: { balance: 50000 },
      $push: { creditedPaymentIds: 'pay-1' },
    });
    expect(options).toEqual({ upsert: true, setDefaultsOnInsert: false });
  });

  it('adds to an existing wallet', async () => {
    const { repo } = repoWith({ modifiedCount: 1, upsertedCount: 0 });

    await expect(repo.creditOnce('user-1', 100, 'pay-2')).resolves.toBe(true);
  });

  it('returns false when this payment was already credited', async () => {
    // Upsert hits the unique userId index, then the retry matches nothing.
    const { repo, updateOne } = repoWith(duplicateKey, {
      modifiedCount: 0,
      upsertedCount: 0,
    });

    await expect(repo.creditOnce('user-1', 100, 'pay-1')).resolves.toBe(false);
    expect(updateOne.mock.calls[1][2]).toEqual({
      upsert: false,
      setDefaultsOnInsert: false,
    });
  });

  it('still credits when another first-time credit created the wallet at the same moment', async () => {
    const { repo } = repoWith(duplicateKey, {
      modifiedCount: 1,
      upsertedCount: 0,
    });

    await expect(repo.creditOnce('user-1', 100, 'pay-2')).resolves.toBe(true);
  });

  it('passes other database errors through', async () => {
    const { repo } = repoWith(new Error('connection lost'));

    await expect(repo.creditOnce('user-1', 100, 'pay-1')).rejects.toThrow(
      'connection lost',
    );
  });
});
