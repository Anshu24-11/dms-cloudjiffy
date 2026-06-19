import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncPartyDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['AD0001', 'AD0002'],
    description: 'Array of synced party codes',
  })
  ADR_CODE: string[];
}

export class SyncPartyResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncPartyDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncPartyDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
