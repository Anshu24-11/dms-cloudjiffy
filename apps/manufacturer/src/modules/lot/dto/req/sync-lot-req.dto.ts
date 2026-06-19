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

export class SyncLotItemDto {
  @ApiProperty({
    example: 'LOT12345',
    description: 'Lot number (DB Column: LOT_NMBR)',
  })
  @MaxLength(25)
  @IsString()
  @IsNotEmpty()
  LOT_NMBR: string;

  @ApiProperty({
    example: 'ITM001',
    description: 'Item code (DB Column: ITM_CODE)',
  })
  @MaxLength(5)
  @IsString()
  @IsNotEmpty()
  ITM_CODE: string;

  @ApiProperty({
    example: true,
    description: 'Is lot active',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  IS_ACTIVE?: boolean;
}

export class SyncLotReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'LOT_MAST', description: 'Table name (LOT_MAST)' })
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
    type: [SyncLotItemDto],
    description: 'Array of lot data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SyncLotItemDto)
  data: SyncLotItemDto[];
}
