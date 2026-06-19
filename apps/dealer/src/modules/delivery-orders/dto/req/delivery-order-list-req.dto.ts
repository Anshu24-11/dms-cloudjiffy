import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class DeliveryOrderListReqDto {
  @ApiPropertyOptional({
    description: 'Search by delivery order number, party name',
  })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  search?: string;

  @ApiPropertyOptional({ default: 1, description: 'Page number' })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => Number(value))
  page?: number = 1;

  @ApiPropertyOptional({ default: 10, description: 'Number of items per page' })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => Number(value))
  limit?: number = 10;
}
