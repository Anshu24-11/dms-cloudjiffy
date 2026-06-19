import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class PaymentTermDataDto {
  @ApiProperty({
    example: 1,
    description: 'Payment code (DB Column: PAY_CODE)',
  })
  @IsNumber()
  @IsNotEmpty()
  PAY_CODE: number;

  @ApiProperty({
    example: 'Advance',
    description: 'Payment name (DB Column: PAY_NAME)',
    required: false,
  })
  @MaxLength(15)
  @IsString()
  @IsOptional()
  PAY_NAME?: string;

  @ApiProperty({
    example: 100.0,
    description: 'Payment percentage (DB Column: PAY_PERC)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  PAY_PERC?: number;

  @ApiProperty({
    example: 'A',
    description: 'Payment type (DB Column: PAY_TYPE)',
    required: false,
  })
  @MaxLength(1)
  @IsString()
  @IsOptional()
  PAY_TYPE?: string;

  @ApiProperty({
    example: 0,
    description: 'Due days (DB Column: DUE_DAYS)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  DUE_DAYS?: number;
}

export class SyncPaymentTermReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'PAY_TERM', description: 'Table name (PAY_TERM)' })
  @IsString()
  @IsNotEmpty()
  table_name: string;

  @ApiProperty({
    example: 'SR0001',
    description: 'Manufacturer code (DB Column: MNF_CODE)',
  })
  @IsString()
  @IsNotEmpty()
  cloud_code: string;

  @ApiProperty({
    type: [PaymentTermDataDto],
    description: 'Array of payment term data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PaymentTermDataDto)
  data: PaymentTermDataDto[];
}
