import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsDateString } from 'class-validator';

export enum SubscriptionDateFilter {
  LAST_7_DAYS = 'last_7_days',
  LAST_30_DAYS = 'last_30_days',
  THIS_MONTH = 'this_month',
  LAST_MONTH = 'last_month',
  CUSTOM = 'custom',
}

export class ListLatestSubscriptionReqDto {
  @ApiPropertyOptional({
    enum: SubscriptionDateFilter,
    default: SubscriptionDateFilter.LAST_7_DAYS,
  })
  @IsOptional()
  @IsEnum(SubscriptionDateFilter)
  filter?: SubscriptionDateFilter;

  @ApiPropertyOptional({ example: '2026-01-01' })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({ example: '2026-01-07' })
  @IsOptional()
  @IsDateString()
  endDate?: string;
}
