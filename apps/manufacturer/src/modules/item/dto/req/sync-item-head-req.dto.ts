import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class ItemHeadDataDto {
  @ApiProperty({
    example: 'HD001',
    description: 'Item head code (DB Column: IHD_CODE)',
  })
  @MaxLength(5)
  @IsString()
  @IsNotEmpty()
  IHD_CODE: string;

  @ApiProperty({
    example: 'Electronics',
    description: 'Item head name (DB Column: IHD_NAME)',
  })
  @MaxLength(50)
  @IsString()
  @IsNotEmpty()
  IHD_NAME: string;
}

export class SyncItemHeadReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'ITM_MHED', description: 'Table name (ITM_MHED)' })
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
    type: [ItemHeadDataDto],
    description: 'Array of item head data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ItemHeadDataDto)
  data: ItemHeadDataDto[];
}
