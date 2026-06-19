import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncSubGradeDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: [1, 2, 3],
    description: 'Array of synced sub-grade codes',
  })
  SUB_GCOD: number[];

  @ApiProperty({
    example: ['GRD001', 'GRD002'],
    description: 'Array of synced grade codes',
  })
  GRD_CODE: string[];
}

export class SyncSubGradeResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncSubGradeDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncSubGradeDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
