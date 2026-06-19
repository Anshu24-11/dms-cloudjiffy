import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class UploadZipDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['CMPM0001/invoices/inv001.pdf', 'CMPM0001/invoices/inv002.pdf'],
    description: 'Array of uploaded S3 object keys',
  })
  uploaded_files: string[];
}

export class UploadZipResDto extends SyncBaseResDto {
  @ApiProperty({
    type: UploadZipDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: UploadZipDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list',
    required: false,
  })
  errors?: FormattedValidationError[];
}
