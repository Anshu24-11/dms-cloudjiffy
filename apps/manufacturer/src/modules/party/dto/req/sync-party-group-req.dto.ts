import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class PartyGroupDataDto {
  @ApiProperty({
    example: 'G001',
    description: 'Group code (DB Column: GRP_CODE)',
  })
  @MaxLength(4)
  @IsString()
  @IsNotEmpty()
  GRP_CODE: string;

  @ApiProperty({
    example: 'Wholesale Group',
    description: 'Group name (DB Column: GRP_NAME)',
  })
  @MaxLength(50)
  @IsString()
  @IsNotEmpty()
  GRP_NAME: string;

  @ApiProperty({
    example: '9876543210',
    description: 'Phone number (DB Column: PHO_NMBR)',
    required: false,
  })
  @MaxLength(100)
  @IsString()
  @IsOptional()
  PHO_NMBR?: string;
}

export class SyncPartyGroupReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'REF_GRUP', description: 'Table name (REF_GRUP)' })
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
    type: [PartyGroupDataDto],
    description: 'Array of party group data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PartyGroupDataDto)
  data: PartyGroupDataDto[];
}
