import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncGradeDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['GRD001', 'GRD002'],
    description: 'Array of synced grade codes',
  })
  GRD_CODE: string[];
}

export class SyncGradeResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncGradeDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncGradeDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
