import { IsOptional, IsString, MaxLength } from 'class-validator';
import { UserRole, UserStatus } from '@/modules/user/domain';
import { MAX_SEARCH_LENGTH } from '@/shared/constants/search.constants';

/** Only `search` is validated. `normalizeGetUsersQuery` cleans the rest. */
export class GetAllUsersDto {
  @IsOptional()
  page!: number;

  @IsOptional()
  limit!: number;

  @IsOptional()
  sortBy?: 'email' | 'displayName' | 'all' | 'createdAt';

  @IsOptional()
  order?: 'asc' | 'desc';

  @IsOptional()
  isVerified?: boolean | undefined | string;

  @IsOptional()
  status?: UserStatus | 'all' | '';

  @IsOptional()
  role?: UserRole | undefined | string;

  @IsOptional()
  @IsString()
  @MaxLength(MAX_SEARCH_LENGTH)
  search?: string;
}
