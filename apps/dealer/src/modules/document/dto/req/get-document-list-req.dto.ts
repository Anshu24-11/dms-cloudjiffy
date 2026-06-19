import { ApiPropertyOptional } from '@nestjs/swagger';
import { DocumentTypeEnum } from '@shareable/enum';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Min,
} from 'class-validator';

export class GetDocumentListReqDto {
  @ApiPropertyOptional({
    description:
      'Search for Document Number, Billing Party Name, Document Type, Document Name, Amount',
    example: 'DOC-1',
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({
    enum: DocumentTypeEnum,
    description: 'Document Type',
    example: DocumentTypeEnum.SALES_INVOICE,
  })
  @IsEnum(DocumentTypeEnum)
  @IsOptional()
  documentType?: DocumentTypeEnum;

  @ApiPropertyOptional({
    description: 'Billing Party Name',
    example: 'Billing Party',
  })
  @IsString()
  @IsOptional()
  billingParty?: string;

  @ApiPropertyOptional({
    description: 'Start Date (DD-MM-YYYY)',
    example: '01-03-2026',
    type: String,
  })
  @IsOptional()
  @IsString()
  @Matches(/^\d{2}-\d{2}-\d{4}$/, {
    message: 'startDate must be in DD-MM-YYYY format',
  })
  startDate?: string; //  stays as raw "01-03-2026", parsed in service

  @ApiPropertyOptional({
    description: 'End Date (DD-MM-YYYY)',
    example: '10-03-2026',
    type: String,
  })
  @IsOptional()
  @IsString()
  @Matches(/^\d{2}-\d{2}-\d{4}$/, {
    message: 'endDate must be in DD-MM-YYYY format',
  })
  endDate?: string; // stays as raw "10-03-2026", parsed in service

  @ApiPropertyOptional({ description: 'Page number', example: 1, default: 1 })
  @IsInt()
  @IsOptional()
  @Min(1)
  @Transform(({ value }) => (value !== undefined ? Number(value) : value))
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Number of records per page',
    example: 10,
    default: 10,
  })
  @IsInt()
  @IsOptional()
  @Min(1)
  @Transform(({ value }) => (value !== undefined ? Number(value) : value))
  limit?: number = 10;
}
