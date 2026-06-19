import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateDeliveryOrderDto {
  @ApiProperty({ description: 'Order number', example: 'D00003/1' })
  @IsNotEmpty()
  @IsString()
  orderNumber: string;

  @ApiProperty({ description: 'Billing party ID', example: 1 })
  @IsNotEmpty()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  billingPartyId: number;

  @ApiPropertyOptional({ description: 'Bill date', example: '0001' })
  @IsOptional()
  @IsString()
  groupCode?: string;

  @ApiPropertyOptional({ description: 'Item code', example: 'IT001' })
  @IsOptional()
  @IsString()
  itemCode?: string;

  @ApiPropertyOptional({ description: 'Lot number', example: 'LOT001' })
  @IsOptional()
  @IsString()
  lotNumber?: string;

  @ApiPropertyOptional({ description: 'Order date', example: '2026-03-24' })
  @IsOptional()
  @IsDateString()
  orderDate?: Date;

  @ApiPropertyOptional({ description: 'Party code', example: 'P00013' })
  @IsOptional()
  @IsString()
  partyCode?: string;

  @ApiPropertyOptional({ description: 'Payment code', example: 1 })
  @Transform(({ value }) => Number(value))
  @IsNumber()
  @IsOptional()
  paymentCode?: number;

  @ApiPropertyOptional({ description: 'Item grade', example: 'GCMP13' })
  @IsOptional()
  @IsString()
  itemGrade?: string;

  @ApiPropertyOptional({ description: 'Sub grade code', example: 1 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  subGradeCode?: number;

  @ApiPropertyOptional({ description: 'Cops pieces', example: 10 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  boxPieces?: number;

  @ApiPropertyOptional({ description: 'Cops pieces', example: 10 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  copsPieces?: number;

  @ApiPropertyOptional({ description: 'Quantity', example: 100 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  quantity?: number;

  @ApiPropertyOptional({
    description: 'Bill remark',
    example: 'Urgent delivery requested',
  })
  @IsOptional()
  @IsString()
  billRemark?: string;

  @ApiPropertyOptional({ description: 'Advanced received', example: false })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value ?? false)
  advancedReceived?: boolean = false;

  @ApiPropertyOptional({ description: 'Basic rate', example: 100 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  basicRate?: number;

  @ApiPropertyOptional({ description: 'Net rate', example: 100 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  netRate?: number;
}
