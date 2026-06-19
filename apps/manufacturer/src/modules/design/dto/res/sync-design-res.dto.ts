import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncDesignDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: [1, 2],
    description: 'Array of synced design codes',
  })
  DEG_CODE: number[];
}

export class SyncDesignResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncDesignDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncDesignDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
