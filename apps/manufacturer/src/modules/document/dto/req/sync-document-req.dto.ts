import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { DocumentTypeEnum } from '@shareable/enum';

export class DocumentDataDto {
  @ApiProperty({
    example: 'CMP1',
    description: 'Company code (DB Column: CMP_CODE)',
  })
  @MaxLength(4)
  @IsString()
  @IsNotEmpty()
  CMP_CODE: string;

  @ApiProperty({
    example: '01',
    description: 'Branch code (DB Column: BRN_CODE)',
  })
  @MaxLength(2)
  @IsString()
  @IsNotEmpty()
  BRN_CODE: string;

  @ApiProperty({
    example: 'TRN000000000001',
    description: 'Transaction code (DB Column: TRN_CODE)',
  })
  @MaxLength(14)
  @IsString()
  @IsNotEmpty()
  TRN_CODE: string;

  @ApiProperty({
    example: '2024-01-15T00:00:00.000Z',
    description: 'Bill date (DB Column: BIL_DATE)',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  BIL_DATE?: string;

  @ApiProperty({
    example: 'INV-001',
    description: 'Bill number (DB Column: BIL_NMBR)',
    required: false,
  })
  @MaxLength(20)
  @IsString()
  @IsOptional()
  BIL_NMBR?: string;

  @ApiProperty({
    example: 'LED001',
    description: 'Ledger code (DB Column: LED_CODE)',
    required: false,
  })
  @MaxLength(6)
  @IsString()
  @IsOptional()
  LED_CODE?: string;

  @ApiProperty({
    example: 'BOK001',
    description: 'Book code (DB Column: BOK_CODE)',
    required: false,
  })
  @MaxLength(6)
  @IsString()
  @IsOptional()
  BOK_CODE?: string;

  @ApiProperty({
    example: 10,
    description: 'Bill pieces (DB Column: BIL_PCES)',
    required: false,
  })
  @IsInt()
  @IsOptional()
  BIL_PCES?: number;

  @ApiProperty({
    example: 100.5,
    description: 'Bill quantity (DB Column: BIL_QNTY)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  BIL_QNTY?: number;

  @ApiProperty({
    example: 5000.0,
    description: 'Bill net amount (DB Column: BIL_NETA)',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  BIL_NETA?: number;

  @ApiProperty({
    example: 'Ledger Name',
    description: 'Ledger name (DB Column: LED_NAME)',
    required: false,
  })
  @MaxLength(250)
  @IsString()
  @IsOptional()
  LED_NAME?: string;

  @ApiProperty({
    example: 'Book Name',
    description: 'Book name (DB Column: BOK_NAME)',
    required: false,
  })
  @MaxLength(100)
  @IsString()
  @IsOptional()
  BOK_NAME?: string;

  @ApiProperty({
    enum: DocumentTypeEnum,
    description: 'Document type (DB Column: DOC_TYPE)',
    required: false,
  })
  @IsEnum(DocumentTypeEnum)
  @IsOptional()
  DOC_TYPE?: DocumentTypeEnum;

  @ApiProperty({
    example: 'CUS001',
    description: 'Dealer code (DB Column: CUS_CODE)',
    required: false,
  })
  @MaxLength(6)
  @IsString()
  @IsOptional()
  CUS_CODE?: string;

  @ApiProperty({
    example: '9876543210',
    description: 'Ledger phone (DB Column: LED_PHON)',
    required: false,
  })
  @MaxLength(15)
  @IsString()
  @IsOptional()
  LED_PHON?: string;

  @ApiProperty({
    example: 'Invoice',
    description: 'Document name (DB Column: DOC_NAME)',
    required: false,
  })
  @MaxLength(50)
  @IsString()
  @IsOptional()
  DOC_NAME?: string;

  @ApiProperty({
    example: 'bill_file.pdf',
    description: 'Bill file (DB Column: BIL_FILE)',
    required: false,
  })
  @MaxLength(45)
  @IsString()
  @IsOptional()
  BIL_FILE?: string;

  @ApiProperty({
    example: '22AAAAA0000A1Z5',
    description: 'GST number (DB Column: GST_NMBR)',
    required: false,
  })
  @MaxLength(16)
  @IsString()
  @IsOptional()
  GST_NMBR?: string;
}

export class SyncDocumentReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'DOC_PRINT', description: 'Table name (DOC_PRINT)' })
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
    type: [DocumentDataDto],
    description: 'Array of document data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DocumentDataDto)
  data: DocumentDataDto[];
}
