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

export class PartyDataDto {
  @ApiProperty({
    example: 'AD0001',
    description: 'Party code (DB Column: ADR_CODE)',
  })
  @MaxLength(6)
  @IsString()
  @IsNotEmpty()
  ADR_CODE: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Party name (DB Column: ADR_NAME)',
  })
  @MaxLength(60)
  @IsString()
  @IsNotEmpty()
  ADR_NAME: string;

  @ApiProperty({
    example: '123 Street Name',
    description: 'Address details (DB Column: ADR_DETA)',
    required: false,
  })
  @MaxLength(300)
  @IsString()
  @IsOptional()
  ADR_DETA?: string;

  @ApiProperty({
    example: '9876543210',
    description: 'Phone number (DB Column: PHO_NMBR)',
    required: false,
  })
  @MaxLength(50)
  @IsString()
  @IsOptional()
  PHO_NMBR?: string;

  @ApiProperty({
    example: '22AAAAA0000A1Z5',
    description: 'GST number (DB Column: GST_NMBR)',
    required: false,
  })
  @MaxLength(15)
  @IsString()
  @IsOptional()
  GST_NMBR?: string;

  @ApiProperty({
    example: '123456',
    description: 'Pin code (DB Column: PIN_CODE)',
    required: false,
  })
  @MaxLength(6)
  @IsString()
  @IsOptional()
  PIN_CODE?: string;
}

export class SyncPartyReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'REF_ADDR', description: 'Table name (REF_ADDR)' })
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
    type: [PartyDataDto],
    description: 'Array of party data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PartyDataDto)
  data: PartyDataDto[];
}
