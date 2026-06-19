import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncLedMasterDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['LED001', 'LED002'],
    description: 'Array of synced LED codes',
  })
  LED_CODE: string[];
}

export class SyncLedMasterResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncLedMasterDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncLedMasterDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
