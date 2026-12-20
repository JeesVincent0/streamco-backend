import 'reflect-metadata';
import { describe, expect, it } from '@jest/globals';
import { ValidationPipe } from '@nestjs/common';
import { GetAllUsersDto } from '../dto';
import { GetCategoriesDto } from '@/modules/category/presentation/dto';
import {
  GetChannelsQueryArgsDto,
  GetChannelsQueryDto,
} from '@/modules/channels/presentation/dto';
import { GetScheduledLivesDto } from '@/modules/live/presentation/dto/channel-live.dto.ts';
import { AdvertiserScheduledLivesDto } from '@/modules/live/presentation/dto/advertiser-live.dto.ts/get-scheduled-lives.dto';

// The same options as main.ts
const pipe = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
});

describe.each([
  GetAllUsersDto,
  GetCategoriesDto,
  GetChannelsQueryDto,
  GetChannelsQueryArgsDto,
  GetScheduledLivesDto,
  AdvertiserScheduledLivesDto,
])('search in %p', (metatype) => {
  const validate = (search: unknown): Promise<unknown> =>
    pipe.transform(
      { page: '1', limit: '10', search },
      { type: 'query', metatype },
    );

  it('accepts up to 100 characters', async () => {
    await expect(validate('a'.repeat(100))).resolves.toMatchObject({
      search: 'a'.repeat(100),
    });
  });

  it('rejects 101 characters', async () => {
    await expect(validate('a'.repeat(101))).rejects.toThrow();
  });
});

describe('admin list queries', () => {
  it.each([GetAllUsersDto, GetCategoriesDto])(
    'still accept every value the client sends (%p)',
    async (metatype) => {
      const query = {
        page: '2',
        limit: '10',
        sortBy: 'createdAt',
        order: 'desc',
        status: '',
        search: '',
      };
      await expect(
        pipe.transform(query, { type: 'query', metatype }),
      ).resolves.toMatchObject(query);
    },
  );
});
