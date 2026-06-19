import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncItemDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['IT001', 'IT002'],
    description: 'Array of synced item codes',
  })
  ITM_CODE: string[];
}

export class SyncItemResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncItemDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncItemDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
