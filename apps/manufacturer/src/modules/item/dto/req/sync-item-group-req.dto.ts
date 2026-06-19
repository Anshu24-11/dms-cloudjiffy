import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class ItemGroupDataDto {
  @ApiProperty({
    example: 'GRP01',
    description: 'Item group code (DB Column: IGP_CODE)',
  })
  @MaxLength(5)
  @IsString()
  @IsNotEmpty()
  IGP_CODE: string;

  @ApiProperty({
    example: 'Raw Materials',
    description: 'Item group name (DB Column: IGP_NAME)',
  })
  @MaxLength(50)
  @IsString()
  @IsNotEmpty()
  IGP_NAME: string;

  @ApiProperty({
    example: 'HD001',
    description: 'Item head code (DB Column: IHD_CODE)',
  })
  @MaxLength(5)
  @IsString()
  @IsNotEmpty()
  IHD_CODE: string;
}

export class SyncItemGroupReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'ITM_GRUP', description: 'Table name (ITM_GRUP)' })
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
    type: [ItemGroupDataDto],
    description: 'Array of item group data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ItemGroupDataDto)
  data: ItemGroupDataDto[];
}
