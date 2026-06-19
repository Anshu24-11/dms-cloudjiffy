import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncItemHeadDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['HD001', 'HD002'],
    description: 'Array of synced item head codes',
  })
  IHD_CODE: string[];
}

export class SyncItemHeadResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncItemHeadDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncItemHeadDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
