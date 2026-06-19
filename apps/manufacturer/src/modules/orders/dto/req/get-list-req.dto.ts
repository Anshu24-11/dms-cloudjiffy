import { ApiPropertyOptional } from '@nestjs/swagger';
import { DealerOrderStatusEnum } from '@shareable/enum';
import { Transform } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class GetQueryDto {
  @ApiPropertyOptional({
    description: 'Search for order number or billing party name',
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  itemCode?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  dealerCode?: string;

  @ApiPropertyOptional({ enum: DealerOrderStatusEnum })
  @IsEnum(DealerOrderStatusEnum)
  @IsOptional()
  status?: DealerOrderStatusEnum;

  @ApiPropertyOptional({ default: 1 })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => Number(value))
  page?: number = 1;

  @ApiPropertyOptional({ default: 10 })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => Number(value))
  limit?: number = 10;

  @ApiPropertyOptional({ default: 'createdAt' })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => String(value))
  sort?: string = 'createdAt';

  @ApiPropertyOptional({ enum: SortOrder, default: SortOrder.DESC })
  @IsString()
  @IsOptional()
  @IsEnum(SortOrder)
  order?: SortOrder = SortOrder.DESC;
}
