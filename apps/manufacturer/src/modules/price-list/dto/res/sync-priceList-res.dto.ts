import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncPriceListDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['2021-07-01', '2021-07-02'],
    description: 'Array of synced effective dates',
  })
  EFF_DATE: string[];
}

export class SyncPriceListResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncPriceListDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncPriceListDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
