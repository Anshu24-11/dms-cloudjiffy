import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class PartyMappingDataDto {
  @ApiProperty({
    example: 'L00001',
    description: 'Ledger code (DB Column: LED_CODE)',
  })
  @MaxLength(6)
  @IsString()
  @IsNotEmpty()
  LED_CODE: string;

  @ApiProperty({
    example: 'AD0001',
    description: 'Party code (DB Column: ADR_CODE)',
  })
  @MaxLength(6)
  @IsString()
  @IsNotEmpty()
  ADR_CODE: string;

  @ApiProperty({
    example: 'G001',
    description: 'Group code (DB Column: GRP_CODE)',
  })
  @MaxLength(6)
  @IsString()
  @IsNotEmpty()
  GRP_CODE: string;

  @ApiProperty({
    example: 'D0001',
    description: 'Dealer code (DB Column: DLR_CODE)',
  })
  @MaxLength(6)
  @IsString()
  @IsNotEmpty()
  DLR_CODE: string;
}

export class SyncPartyMappingReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'MAP_LDAD', description: 'Table name (MAP_LDAD)' })
  @IsString()
  @IsNotEmpty()
  table_name: string;

  @ApiProperty({
    example: 'MNF001',
    description: 'Manufacturer code (DB Column: MNF_CODE)',
  })
  @IsString()
  @IsNotEmpty()
  cloud_code: string;

  @ApiProperty({
    type: [PartyMappingDataDto],
    description: 'Array of party mapping data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PartyMappingDataDto)
  data: PartyMappingDataDto[];
}
