import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncLotDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['0001', '0002'],
    description: 'Array of synced lot numbers',
  })
  LOT_NMBR: string[];
}

export class SyncLotResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncLotDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncLotDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
