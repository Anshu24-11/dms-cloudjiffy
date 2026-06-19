import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncPartyMappingDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['L00001', 'L00002'],
    description: 'Array of synced ledger codes',
  })
  LED_CODE: string[];

  @ApiProperty({
    example: ['AD0001', 'AD0002'],
    description: 'Array of synced party codes',
  })
  ADR_CODE: string[];

  @ApiProperty({
    example: ['D0001', 'D0002'],
    description: 'Array of synced dealer codes',
  })
  DLR_CODE: string[];
}

export class SyncPartyMappingResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncPartyMappingDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncPartyMappingDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
