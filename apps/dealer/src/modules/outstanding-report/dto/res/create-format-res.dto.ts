import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

class FormatColumn {
  @ApiProperty({ description: 'Key of the column', example: 'companyName' })
  @Expose()
  key: string;

  @ApiProperty({ description: 'Label of the column', example: 'Company Name' })
  @Expose()
  label: string;

  @ApiProperty({ description: 'Sequence of the column', example: 1 })
  @Expose()
  sequence: number;
}

export class CreateFormatResDto {
  @ApiProperty({ description: 'Format ID', example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ description: 'Format Name', example: 'Outstanding Report' })
  @Expose()
  formatName: string;

  @ApiProperty({
    description: 'Format Columns',
    example: FormatColumn,
    type: FormatColumn,
  })
  @Expose()
  @Type(() => FormatColumn)
  formatColumns: FormatColumn[];

  @ApiProperty({
    description: 'Group By Columns',
    example: FormatColumn,
    type: FormatColumn,
  })
  @Expose()
  @Type(() => FormatColumn)
  groupByColumns: FormatColumn[];

  @ApiProperty({ description: 'Manufacturer Code', example: '123456' })
  @Expose()
  manufacturerCode: string;

  @ApiProperty({ description: 'Created By', example: 'Dealer 1' })
  @Expose()
  createdBy: string;

  @ApiProperty({ description: 'Is Default Format', example: false })
  @Expose()
  isDefault: boolean;

  @ApiProperty({ description: 'Is Active', example: true })
  @Expose()
  isActive: boolean;

  @ApiProperty({ description: 'Created At', example: new Date() })
  @Expose()
  createdAt: Date;
}
