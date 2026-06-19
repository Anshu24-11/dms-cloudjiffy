import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';

class FormatColumn {
  @ApiProperty({
    description: 'Key of the column',
    example: 'companyName',
  })
  @IsString()
  @IsNotEmpty({ message: 'Key is required' })
  key: string;

  @ApiProperty({
    description: 'Label of the column',
    example: 'Company Name',
  })
  @IsString()
  @IsNotEmpty({ message: 'Label is required' })
  label: string;

  @ApiProperty({ description: 'Sequence of the column', example: 1 })
  @IsNumber()
  @IsNotEmpty({ message: 'Sequence is required' })
  @Transform(({ value }) => Number(value))
  sequence: number;
}

export class CreateOutstandingReportFormatDto {
  @ApiProperty({ description: 'Format name', example: 'Tech Mahindra' })
  @IsString()
  @Transform(({ value }) => value.trim())
  @IsNotEmpty({ message: 'Format name is required' })
  formatName: string;

  @ApiProperty({
    description: 'Format Column',
    type: [FormatColumn],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @IsNotEmpty({ message: 'Format Column is required' })
  @Type(() => FormatColumn)
  formatColumns: FormatColumn[];

  @ApiProperty({
    description: 'Group By Column',
    type: [FormatColumn],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @IsNotEmpty({ message: 'Group Column is required' })
  @Type(() => FormatColumn)
  groupByColumns: FormatColumn[];
}
