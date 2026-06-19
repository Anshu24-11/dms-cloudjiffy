import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class HsnDataDto {
  @ApiProperty({
    example: '72071100',
    description: 'HSN code (DB Column: HSN_CODE)',
  })
  @MaxLength(10)
  @IsString()
  @IsNotEmpty()
  HSN_CODE: string;

  @ApiProperty({
    example: 'Semi-finished products of iron',
    description: 'HSN description (DB Column: HSN_DESC)',
    required: false,
  })
  @IsOptional()
  @MaxLength(200)
  @IsString()
  HSN_DESC?: string;

  @ApiProperty({
    example: 18.0,
    description: 'GST rate (DB Column: GST_RATE)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  GST_RATE?: number;

  @ApiProperty({
    example: 'G',
    description: 'HSN type (DB Column: HSN_TYPE)',
    required: false,
  })
  @IsOptional()
  @MaxLength(1)
  @IsString()
  HSN_TYPE?: string;

  @ApiProperty({
    example: 12.0,
    description: 'GST rate 1 (DB Column: GST_RAT1)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  GST_RAT1?: number;

  @ApiProperty({
    example: 0.0,
    description: 'GST cess (DB Column: GST_CESS)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  GST_CESS?: number;
}

export class SyncHsnReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'HSN_MAST', description: 'Table name (HSN_MAST)' })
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
    type: [HsnDataDto],
    description: 'Array of HSN data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HsnDataDto)
  data: HsnDataDto[];
}
