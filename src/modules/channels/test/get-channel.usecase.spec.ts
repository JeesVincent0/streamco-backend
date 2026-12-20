import { describe, expect, it, jest } from '@jest/globals';
import { IStorageService } from '@/shared/infrastructure/storage/storage-service.port';
import { Channel } from '../domain/entity';
import { IChannelRepo } from '../application/ports';
import { GetChannelUseCase } from '../application/usecase';
import { ChannelResponseMappers } from '../presentation/mappers';

const channel = Channel.create({
  channelName: 'Jees Live',
  channelId: 'jees_live',
  userId: 'owner-1',
});

const setup = (found: Channel | null) => {
  const getBalance = jest.fn<(userId: string) => Promise<number>>();
  getBalance.mockResolvedValue(50000);
  const repo = {
    findByChannelId: () => Promise.resolve(found),
  } as unknown as IChannelRepo;
  return { usecase: new GetChannelUseCase(repo, { getBalance }), getBalance };
};

describe('GetChannelUseCase (admin)', () => {
  it("returns the channel with its owner's balance", async () => {
    const { usecase, getBalance } = setup(channel);

    await expect(usecase.execute({ channelId: 'jees_live' })).resolves.toEqual({
      channel,
      walletBalance: 50000,
    });
    expect(getBalance).toHaveBeenCalledWith('owner-1');
  });

  it('does not read a wallet when the channel does not exist', async () => {
    const { usecase, getBalance } = setup(null);
    await expect(usecase.execute({ channelId: 'nope' })).rejects.toThrow(
      'Channel not exists',
    );
    expect(getBalance).not.toHaveBeenCalled();
  });
});

describe('ChannelResponseMappers', () => {
  const storage = {} as IStorageService;

  it('adds walletBalance to the admin response', async () => {
    await expect(
      ChannelResponseMappers.toAdminChannel(channel, 50000, storage),
    ).resolves.toMatchObject({ channelId: 'jees_live', walletBalance: 50000 });
  });

  it('never adds walletBalance to the public responses', async () => {
    await expect(
      ChannelResponseMappers.toChannel(channel, storage),
    ).resolves.not.toHaveProperty('walletBalance');
    expect(ChannelResponseMappers.toChannels([channel])[0]).not.toHaveProperty(
      'walletBalance',
    );
  });
});
