import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncCompanyDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['0001', '0002'],
    description: 'Array of synced company codes',
  })
  CMP_CODE: string[];
}

export class SyncCompanyResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncCompanyDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncCompanyDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
