import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DealerOrderStatusEnum } from '@shareable/enum';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class GetOrderListReqDto {
  @ApiProperty({ description: 'Manufacturer Code', example: 'CMPM0001' })
  @IsString()
  @IsNotEmpty()
  manufacturerCode: string;

  @ApiPropertyOptional({
    description: 'Search for order number or billing party name',
    example: 'D00001/1',
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({
    enum: DealerOrderStatusEnum,
    description: 'Order status',
    example: DealerOrderStatusEnum.PENDING,
  })
  @IsEnum(DealerOrderStatusEnum)
  @IsOptional()
  status?: DealerOrderStatusEnum;

  @ApiPropertyOptional({ description: 'Page number', example: 1, default: 1 })
  @IsInt()
  @IsOptional()
  @Min(1)
  @Transform(({ value }) => Number(value))
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Number of records per page',
    example: 10,
    default: 10,
  })
  @IsInt()
  @IsOptional()
  @Min(1)
  @Transform(({ value }) => Number(value))
  limit?: number = 10;
}
