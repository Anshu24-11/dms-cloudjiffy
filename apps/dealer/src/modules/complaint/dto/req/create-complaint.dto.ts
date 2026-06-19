import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateComplaintDto {
  @ApiProperty({ description: 'Manufacturer code', example: 'TK0001' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(10)
  manufacturerCode: string;

  @ApiProperty({ description: 'Complaint date', example: '2025-04-24' })
  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'complaintDate must be in YYYY-MM-DD format',
  })
  @IsDateString()
  complaintDate: string;

  @ApiPropertyOptional({ description: 'Complaint time', example: '05:50' })
  @IsOptional()
  @IsString()
  @Matches(/^(?:0[1-9]|1\d|2[0-3]):[0-5]\d|00:(?:0[1-9]|[1-5]\d)$/, {
    message:
      'complaintTime must be in HH:mm format and between 00:01 and 23:59',
  })
  complaintTime?: string;

  @ApiProperty({ description: 'Complaint type', example: 'Broken Product' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  complaintType: string;

  @ApiPropertyOptional({
    description: 'Complaint description',
    example: 'Lorem Ipsum is simply dummy text',
  })
  @IsOptional()
  @IsString()
  complaintDescription?: string;

  @ApiPropertyOptional({
    description: 'Concern person name',
    example: 'Rahul Patel',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  concernPersonName?: string;

  @ApiPropertyOptional({ description: 'Contact number', example: '9588541023' })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  contactNumber?: string;

  @ApiPropertyOptional({
    description: 'Reference invoice number',
    example: '98745',
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  referenceInvoiceNo?: string;

  @ApiPropertyOptional({ description: 'Invoice date', example: '2025-04-24' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Invoice Date must be in YYYY-MM-DD format',
  })
  @IsOptional()
  @IsDateString()
  invoiceDate?: string;

  @ApiPropertyOptional({
    description: 'Complaint by person name',
    example: 'Divyesh',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  complaintBy?: string;
}
