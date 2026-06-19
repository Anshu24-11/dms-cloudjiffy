import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class LedMasterDataDto {
  @ApiProperty({
    example: 'LED001',
    description: 'LED code (DB Column: LED_CODE)',
  })
  @MaxLength(6)
  @IsString()
  @IsNotEmpty()
  LED_CODE: string;

  @ApiProperty({
    example: 'LED Name',
    description: 'LED name (DB Column: LED_NAME)',
  })
  @MaxLength(100)
  @IsString()
  @IsNotEmpty()
  LED_NAME: string;

  @ApiProperty({
    example: 'LH',
    description: 'Ledger head code (DB Column: LHD_CODE)',
  })
  @MaxLength(3)
  @IsString()
  @IsNotEmpty()
  LHD_CODE: string;

  @ApiProperty({
    example: 'Office Address',
    description: 'Office address (DB Column: OFF_ADDR)',
    required: false,
  })
  @MaxLength(200)
  @IsOptional()
  @IsString()
  OFF_ADDR?: string;

  @ApiProperty({
    example: 'GST123456789',
    description: 'GST number (DB Column: GST_NMBR)',
    required: false,
  })
  @MaxLength(15)
  @IsString()
  @IsOptional()
  GST_NMBR?: string;

  @ApiProperty({
    example: 'PAN1234567',
    description: 'PAN number (DB Column: LED_PANN)',
    required: false,
  })
  @MaxLength(50)
  @IsString()
  @IsOptional()
  LED_PANN?: string;

  @ApiProperty({
    example: 'GRP1',
    description: 'Group code (DB Column: GRP_CODE)',
    required: false,
  })
  @MaxLength(4)
  @IsString()
  @IsOptional()
  GRP_CODE?: string;

  @ApiProperty({
    example: 30,
    description: 'Credit days (DB Column: CRE_DAYS)',
  })
  @IsInt()
  @IsNotEmpty()
  CRE_DAYS: number;

  @ApiProperty({
    example: 10000,
    description: 'Credit limit (DB Column: CRE_LIMI)',
  })
  @IsInt()
  @IsNotEmpty()
  CRE_LIMI: number;

  @ApiProperty({
    example: 'email@example.com',
    description: 'Email address (DB Column: EMA_ADDR)',
    required: false,
  })
  @MaxLength(200)
  @IsString()
  @IsOptional()
  EMA_ADDR?: string;

  @ApiProperty({
    example: 'Contact Person',
    description: 'Contact person (DB Column: CON_PERS)',
    required: false,
  })
  @MaxLength(50)
  @IsString()
  @IsOptional()
  CON_PERS?: string;

  @ApiProperty({
    example: 'AREA',
    description: 'Area code (DB Column: ARE_CODE)',
    required: false,
  })
  @MaxLength(4)
  @IsString()
  @IsOptional()
  ARE_CODE?: string;

  @ApiProperty({
    example: '1234567890',
    description: 'Mobile number (DB Column: MOB_NMBR)',
    required: false,
  })
  @MaxLength(40)
  @IsString()
  @IsOptional()
  MOB_NMBR?: string;

  @ApiProperty({
    example: '1234567890',
    description: 'Office number (DB Column: OFF_NMBR)',
    required: false,
  })
  @MaxLength(40)
  @IsString()
  @IsOptional()
  OFF_NMBR?: string;

  @ApiProperty({
    example: 123,
    description: 'Employee code (DB Column: EMP_CODE)',
    required: false,
  })
  @IsInt()
  @IsOptional()
  EMP_CODE?: number;

  @ApiProperty({
    example: 'Field Name',
    description: 'Field name (DB Column: FLD_NAME)',
    required: false,
  })
  @MaxLength(15)
  @IsString()
  @IsOptional()
  FLD_NAME?: string;
}

export class SyncLedMasterReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'LED_MAST', description: 'Table name (LED_MAST)' })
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
    type: [LedMasterDataDto],
    description: 'Array of LED master data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LedMasterDataDto)
  data: LedMasterDataDto[];
}
