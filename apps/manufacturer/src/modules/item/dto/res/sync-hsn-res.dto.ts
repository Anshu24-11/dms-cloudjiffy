import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncHsnDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['72071100', '72071200'],
    description: 'Array of synced HSN codes',
  })
  HSN_CODE: string[];
}

export class SyncHsnResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncHsnDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncHsnDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
