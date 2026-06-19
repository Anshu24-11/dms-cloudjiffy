import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncPaymentTermDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: [1, 2, 3],
    description: 'Array of synced payment codes',
  })
  PAY_CODE: number[];
}

export class SyncPaymentTermResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncPaymentTermDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncPaymentTermDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
