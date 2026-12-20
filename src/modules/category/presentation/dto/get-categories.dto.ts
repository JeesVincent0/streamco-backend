import { IsOptional, IsString, MaxLength } from 'class-validator';
import { CATEGORY_STATUS } from '../../domain/enums/category-status.enum';
import { MAX_SEARCH_LENGTH } from '@/shared/constants/search.constants';

/** Only `search` is validated; the other values are used as sent. */
export class GetCategoriesDto {
  @IsOptional()
  page!: number;

  @IsOptional()
  limit!: number;

  @IsOptional()
  sortBy?: 'name' | 'slug' | 'liveCount' | 'scheduledLiveCount' | '' | 'all';

  @IsOptional()
  order?: 'asc' | 'desc';

  @IsOptional()
  status!: CATEGORY_STATUS | string;

  @IsOptional()
  @IsString()
  @MaxLength(MAX_SEARCH_LENGTH)
  search?: string;
}
