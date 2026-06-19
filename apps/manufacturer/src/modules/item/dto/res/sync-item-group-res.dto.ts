import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncItemGroupDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['GRP01', 'GRP02'],
    description: 'Array of synced item group codes',
  })
  IGP_CODE: string[];
}

export class SyncItemGroupResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncItemGroupDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncItemGroupDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
