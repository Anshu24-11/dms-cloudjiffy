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

export class CompanyDataDto {
  @ApiProperty({
    example: 'CMP001',
    description: 'Company code (DB Column: CMP_CODE)',
  })
  @MaxLength(6)
  @IsString()
  @IsNotEmpty()
  CMP_CODE: string;

  @ApiProperty({
    example: 'ABC Company',
    description: 'Company name (DB Column: CMP_NAME)',
  })
  @MaxLength(150)
  @IsString()
  @IsNotEmpty()
  CMP_NAME: string;

  @ApiProperty({
    example: '123 Main Street',
    description: 'Office address (DB Column: OFF_ADDR)',
    required: false,
  })
  @MaxLength(250)
  @IsString()
  @IsOptional()
  OFF_ADDR?: string;

  @ApiProperty({
    example: '456 Factory Road',
    description: 'Factory address (DB Column: FAC_ADDR)',
    required: false,
  })
  @MaxLength(250)
  @IsString()
  @IsOptional()
  FAC_ADDR?: string;

  @ApiProperty({
    example: '1.0',
    description: 'Company version (DB Column: CMP_VERS)',
    required: false,
  })
  @MaxLength(6)
  @IsString()
  @IsOptional()
  CMP_VERS?: string;

  @ApiProperty({
    example: '01',
    description: 'Business code (DB Column: BUS_CODE)',
    required: false,
  })
  @MaxLength(2)
  @IsString()
  @IsOptional()
  BUS_CODE?: string;

  @ApiProperty({
    example: '1234567890',
    description: 'Office phone (DB Column: OFF_PHON)',
    required: false,
  })
  @MaxLength(50)
  @IsString()
  @IsOptional()
  OFF_PHON?: string;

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
    example: 'company@example.com',
    description: 'Company email (DB Column: CMP_EMID)',
    required: false,
  })
  @MaxLength(50)
  @IsString()
  @IsOptional()
  CMP_EMID?: string;
}

export class SyncCompanyReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'CMP_MAST', description: 'Table name (CMP_MAST)' })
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
    type: [CompanyDataDto],
    description: 'Array of company data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CompanyDataDto)
  data: CompanyDataDto[];
}
