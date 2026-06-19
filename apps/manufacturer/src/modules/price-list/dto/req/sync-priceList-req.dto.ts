import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class PriceListDto {
  @ApiProperty({ example: 'ITM01' })
  @MaxLength(5)
  @IsString()
  @IsNotEmpty()
  ITM_CODE: string;

  @ApiProperty({ example: 100.5 })
  @IsNumber()
  @IsNotEmpty()
  ITM_RATE: number;

  @ApiProperty({ example: '2021-07-01 09:00:00' })
  @IsDateString()
  @IsNotEmpty()
  EFF_DATE: string;

  @ApiProperty({ example: '1ST' })
  @MaxLength(10)
  @IsString()
  @IsNotEmpty()
  ITM_GRAD: string;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @IsNotEmpty()
  SUB_GCOD: number;

  @ApiProperty({ example: 'A1FD1' })
  @MaxLength(40)
  @IsString()
  @IsNotEmpty()
  GRD_NAME: string;
}

export class SyncPriceListReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'PRC_LIST', description: 'Table name (PRC_LIST)' })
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
    type: [PriceListDto],
    description: 'Array of price list data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PriceListDto)
  data: PriceListDto[];
}
