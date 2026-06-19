import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncPartyGroupDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['G001', 'G002'],
    description: 'Array of synced group codes',
  })
  GRP_CODE: string[];
}

export class SyncPartyGroupResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncPartyGroupDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncPartyGroupDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
