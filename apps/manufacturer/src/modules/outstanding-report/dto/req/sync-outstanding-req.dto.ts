import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class SyncOutstandingItemDto {
  @ApiProperty({
    example: '0002',
    description: 'Company code (DB Column: CMP_CODE)',
  })
  @MaxLength(10)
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
    example: '06012658000025',
    description: 'Transaction code (DB Column: TRN_CODE)',
  })
  @MaxLength(14)
  @IsString()
  @IsNotEmpty()
  TRN_CODE: string;

  @ApiProperty({
    example: '2026-06-01',
    description: 'Bill date (DB Column: BIL_DATE)',
    required: false,
  })
  @IsOptional()
  @IsString()
  BIL_DATE?: string;

  @ApiProperty({
    example: 'INV001',
    description: 'Bill number (DB Column: BIL_NMBR)',
    required: false,
  })
  @MaxLength(20)
  @IsOptional()
  @IsString()
  BIL_NMBR?: string;

  @ApiProperty({
    example: 1000.0,
    description: 'Net amount (DB Column: BIL_NETA)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  BIL_NETA?: number;

  @ApiProperty({
    example: 30,
    description: 'Due days (DB Column: DUE_DAYS)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  DUE_DAYS?: number;

  @ApiProperty({
    example: '2026-07-01',
    description: 'Due date (DB Column: DUE_DATE)',
    required: false,
  })
  @IsOptional()
  @IsString()
  DUE_DATE?: string;

  @ApiProperty({
    example: 500.0,
    description: 'Total receipt amount (DB Column: TOT_RAMT)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  TOT_RAMT?: number;

  @ApiProperty({
    example: 500.0,
    description: 'Due amount (DB Column: BALANCE)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  BALANCE?: number;

  @ApiProperty({
    example: 'DL0001',
    description: 'Dealer code (DB Column: CUS_CODE)',
    required: false,
  })
  @MaxLength(6)
  @IsOptional()
  @IsString()
  CUS_CODE?: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Collection man (DB Column: EMP_NAME)',
    required: false,
  })
  @MaxLength(50)
  @IsOptional()
  @IsString()
  EMP_NAME?: string;

  @ApiProperty({
    example: 'Party Name',
    description: 'Party name (DB Column: LED_NAME)',
    required: false,
  })
  @MaxLength(50)
  @IsOptional()
  @IsString()
  LED_NAME?: string;

  @ApiProperty({
    example: 'Area Name',
    description: 'Area name (DB Column: ARE_NAME)',
    required: false,
  })
  @MaxLength(50)
  @IsOptional()
  @IsString()
  ARE_NAME?: string;

  @ApiProperty({
    example: 'Agent Name',
    description: 'Agent name (DB Column: AGE_NAME)',
    required: false,
  })
  @MaxLength(50)
  @IsOptional()
  @IsString()
  AGE_NAME?: string;

  @ApiProperty({
    example: 'Group Name',
    description: 'Group name (DB Column: GRP_NAME)',
    required: false,
  })
  @MaxLength(50)
  @IsOptional()
  @IsString()
  GRP_NAME?: string;

  @ApiProperty({
    example: '1234567890',
    description: 'Party phone (DB Column: LED_PHON)',
    required: false,
  })
  @MaxLength(13)
  @IsOptional()
  @IsString()
  LED_PHON?: string;

  @ApiProperty({
    example: '0987654321',
    description: 'Agent phone (DB Column: AGE_PHON)',
    required: false,
  })
  @MaxLength(13)
  @IsOptional()
  @IsString()
  AGE_PHON?: string;

  @ApiProperty({
    example: 'Company Alias',
    description: 'Company alias (DB Column: CMP_ALIS)',
    required: false,
  })
  @MaxLength(30)
  @IsOptional()
  @IsString()
  CMP_ALIS?: string;

  @ApiProperty({
    example: 'Office Address',
    description: 'Office address (DB Column: OFF_ADDR)',
    required: false,
  })
  @MaxLength(250)
  @IsOptional()
  @IsString()
  OFF_ADDR?: string;

  @ApiProperty({
    example: 'Delivery Party Name',
    description: 'Delivery party name (DB Column: DLY_NAME)',
    required: false,
  })
  @MaxLength(150)
  @IsOptional()
  @IsString()
  DLY_NAME?: string;

  @ApiProperty({
    example: 'Delivery Address',
    description: 'Delivery address (DB Column: DLY_ADDR)',
    required: false,
  })
  @MaxLength(250)
  @IsOptional()
  @IsString()
  DLY_ADDR?: string;

  @ApiProperty({
    example: 'Sales Man',
    description: 'Sales man (DB Column: SAL_MANS)',
    required: false,
  })
  @MaxLength(50)
  @IsOptional()
  @IsString()
  SAL_MANS?: string;

  @ApiProperty({
    example: 100.0,
    description: 'Quantity (DB Column: BIL_QNTY)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  BIL_QNTY?: number;

  @ApiProperty({
    example: 5.0,
    description: 'Interest rate (DB Column: INT_RATE)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  INT_RATE?: number;

  @ApiProperty({
    example: 'GST123456789',
    description: 'GST number (DB Column: GST_NMBR)',
    required: false,
  })
  @MaxLength(15)
  @IsOptional()
  @IsString()
  GST_NMBR?: string;

  @ApiProperty({
    example: 'LED001',
    description: 'Party code (DB Column: LED_CODE)',
    required: false,
  })
  @MaxLength(20)
  @IsOptional()
  @IsString()
  LED_CODE?: string;

  @ApiProperty({
    example: 'Item Design',
    description: 'Item design (DB Column: ITM_DEGN)',
    required: false,
  })
  @MaxLength(40)
  @IsOptional()
  @IsString()
  ITM_DEGN?: string;

  @ApiProperty({
    example: 'Company Name',
    description: 'Company name (DB Column: CMP_NAME)',
    required: false,
  })
  @MaxLength(150)
  @IsOptional()
  @IsString()
  CMP_NAME?: string;
}

export class SyncOutstandingReqDto {
  @ApiProperty({ example: '1.0', description: 'API version' })
  @IsString()
  @IsNotEmpty()
  version: string;

  @ApiProperty({ example: 'RPT_OS', description: 'Table name (RPT_OS)' })
  @IsString()
  @IsNotEmpty()
  table_name: string;

  @ApiProperty({
    example: 'TK0001',
    description: 'Manufacturer code (DB Column: MNF_CODE)',
  })
  @IsString()
  @IsNotEmpty()
  cloud_code: string;

  @ApiProperty({
    example: 'OS',
    description: 'Voucher type',
  })
  @IsString()
  @IsNotEmpty()
  voucher_type: string;

  @ApiProperty({
    example: 1,
    description: 'Page number',
  })
  @IsNumber()
  pageno: number;

  @ApiProperty({
    type: [SyncOutstandingItemDto],
    description: 'Array of outstanding data to sync',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SyncOutstandingItemDto)
  data: SyncOutstandingItemDto[];
}
