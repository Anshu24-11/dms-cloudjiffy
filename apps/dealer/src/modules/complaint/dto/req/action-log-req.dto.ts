import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsDateString,
  IsBoolean,
  IsOptional,
  ValidateIf,
  Matches,
} from 'class-validator';

export class CreateActionLogDto {
  @ApiProperty({
    description: 'Follow-up date',
    example: '2025-01-25',
  })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'followUpDate must be in YYYY-MM-DD format',
  })
  @IsNotEmpty()
  @IsDateString()
  followUpDate: string;

  @ApiProperty({
    description: 'Person responsible for follow-up',
    example: 'John Doe',
  })
  @IsNotEmpty()
  @IsString()
  followUpBy: string;

  @ApiPropertyOptional({
    description: 'Contact person name',
    example: 'Jane Smith',
  })
  @IsOptional()
  @IsString()
  contactPerson?: string;

  @ApiPropertyOptional({
    description: 'Description of the action',
    example: 'Follow-up call scheduled to discuss the issue',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Whether the complaint site was visited',
    example: false,
    default: false,
  })
  @IsNotEmpty()
  @IsBoolean()
  isVisited: boolean;

  @ApiPropertyOptional({
    description: 'Date of visit (required if isVisited is true)',
    example: '2025-01-26',
  })
  @ValidateIf((o) => o.isVisited === true)
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'visitedDate must be in YYYY-MM-DD format',
  })
  @IsNotEmpty()
  @IsDateString()
  visitedDate?: string;

  @ApiPropertyOptional({
    description: 'Description of the visit',
    example: 'Visited the dealer location and inspected the product',
  })
  @IsOptional()
  @IsString()
  visitDescription?: string;
}
