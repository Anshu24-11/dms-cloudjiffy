import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SyncBaseDataDto, SyncBaseResDto } from '@shareable/dto/sync-base-res';
import { FormattedValidationError } from '@shareable/interface';

export class SyncOutstandingDataDto extends SyncBaseDataDto {
  @ApiProperty({
    example: ['CMP001', 'CMP002'],
    description: 'Array of synced company codes',
  })
  CMP_CODE: string[];

  @ApiProperty({
    example: ['BRN001', 'BRN002'],
    description: 'Array of synced branch codes',
  })
  BRN_CODE: string[];

  @ApiProperty({
    example: ['TRN000000001', 'TRN000000002'],
    description: 'Array of synced transaction codes',
  })
  TRN_CODE: string[];
}

export class SyncOutstandingResDto extends SyncBaseResDto {
  @ApiProperty({
    type: SyncOutstandingDataDto,
    description: 'Response data on success, empty string on error',
  })
  data: SyncOutstandingDataDto | '';

  @ApiPropertyOptional({
    type: [Object],
    description: 'Detailed error list (only present on failure)',
    required: false,
  })
  errors?: FormattedValidationError[];
}
