import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class ItemDataDto {
  @ApiProperty({
    example: 'IT001',
    description: 'Item code (DB Column: ITM_CODE)',
  })
  @MaxLength(5)
  @IsString()
  @IsNotEmpty()
  ITM_CODE: string;

  @ApiProperty({
    example: 'Steel Rod',
    description: 'Item name (DB Column: ITM_NAME)',
  })
  @MaxLength(255)
  @IsString()
  @IsNotEmpty()
  ITM_NAME: string;

  @ApiProperty({
    example: 'GRP01',
    description: 'Item group code (DB Column: IGP_CODE)',
  })
  @MaxLength(5)
  @IsString()
  @IsNotEmpty()
  IGP_CODE: string;

  @ApiProperty({
    example: 'HD001',
    description: 'Item head code (DB Column: IHD_CODE)',
  })
  @MaxLength(5)
  @IsString()
  @IsNotEmpty()
  IHD_CODE: string;

  @ApiProperty({
    example: '720711',
    description: 'HSN code (DB Column: HSN_CODE)',
    required: false,
  })
  @MaxLength(10)
  @IsString()
  @IsOptional()
  HSN_CODE?: string;

  @ApiProperty({
    example: 'KG',
    description: 'Item unit (DB Column: ITM_UNIT)',
    required: false,
  })
  @MaxLength(20)
  @IsString()
  @IsOptional()
  ITM_UNIT?: string;

  @ApiProperty({
    example: true,
    description: 'Item active status (DB Column: IS_ACTIVE)',
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  IS_ACTIVE?: boolean;
}

export class SyncItemReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'ITM_MAST', description: 'Table name (ITM_MAST)' })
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
    type: [ItemDataDto],
    description: 'Array of item data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ItemDataDto)
  data: ItemDataDto[];
}
