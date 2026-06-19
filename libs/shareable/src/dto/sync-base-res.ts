import { ApiProperty } from '@nestjs/swagger';

export class SyncBaseDataDto {
  @ApiProperty({ example: 5, description: 'Number of rows synced' })
  record_count: number;
}

export class SyncBaseResDto {
  @ApiProperty({
    example: 1,
    description: 'Status: 1 for success, 0 for failure',
  })
  status: number;

  @ApiProperty({ example: '', description: 'Error message if any' })
  error: string;
}
