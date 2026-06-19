import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DealerStatusEnum, SortOrder } from '@shareable/enum';
import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class GetDealersRequestDto {
  @ApiProperty({
    example: 1,
    required: false,
    description: 'Page number',
  })
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  @IsOptional()
  page?: number = 1;

  @ApiProperty({
    example: 10,
    required: false,
    description: 'Number of items per page',
  })
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  @IsOptional()
  limit?: number = 10;

  @ApiProperty({
    example: 'John',
    required: false,
    description: 'Search term for dealer name or code',
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({
    enum: DealerStatusEnum,
    description: 'Filter by dealer status',
  })
  @IsEnum(DealerStatusEnum)
  @IsOptional()
  status?: DealerStatusEnum;

  @ApiPropertyOptional({
    example: 'createdAt',
    description: 'Sort by field',
  })
  @IsString()
  @IsOptional()
  sortBy?: string = 'createdAt';

  @ApiPropertyOptional({
    enum: SortOrder,
    description: 'Sort order',
  })
  @IsEnum(SortOrder)
  @IsOptional()
  sortOrder?: SortOrder = SortOrder.DESC;
}
