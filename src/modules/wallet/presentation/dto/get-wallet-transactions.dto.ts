import {
  LedgerEntryDirection,
  LedgerTransactionType,
} from '@/modules/ledger/domain/enums';
import { Transform, Type } from 'class-transformer';
import { IsEnum, IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';

const emptyToUndefined = ({ value }: { value: unknown }) =>
  value === '' ? undefined : value;

export class GetWalletTransactionsDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1_000_000)
  page: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 10;

  @IsIn(['createdAt', 'amount'])
  sortBy: 'createdAt' | 'amount' = 'createdAt';

  @IsIn(['asc', 'desc'])
  order: 'asc' | 'desc' = 'desc';

  @IsOptional()
  @Transform(emptyToUndefined)
  @IsEnum(LedgerEntryDirection)
  direction?: LedgerEntryDirection;

  @IsOptional()
  @Transform(emptyToUndefined)
  @IsEnum(LedgerTransactionType)
  type?: LedgerTransactionType;
}
