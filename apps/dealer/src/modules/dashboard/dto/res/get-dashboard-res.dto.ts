import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class DealerComplaintStatsResDto {
  @ApiProperty({
    description: 'Total number of open/pending complaints',
    example: 5,
  })
  @Expose()
  open: number;

  @ApiProperty({
    description: 'Total number of closed complaints',
    example: 10,
  })
  @Expose()
  close: number;

  @ApiProperty({
    description: 'Total number of complaints',
    example: 15,
  })
  @Expose()
  total: number;
}

export class DealerOrderStatsResDto {
  @ApiProperty({
    description: 'Total number of pending orders',
    example: 5,
  })
  @Expose()
  pending: number;

  @ApiProperty({
    description: 'Total quantity of items in orders',
    example: 100,
  })
  @Expose()
  quantity: number;
}

export class LastSyncResDto {
  @ApiProperty({
    example: '2026-03-20T10:30:00.000Z',
    description: 'Last successful upload sync timestamp',
  })
  @Expose()
  lastSyncAt: Date;
}

export class GetDealerDashboardResDto {
  @ApiProperty({
    description: 'Dealer order',
    type: DealerOrderStatsResDto,
  })
  @Expose()
  orders: DealerOrderStatsResDto;

  @ApiProperty({
    description: 'Dealer complaint',
    type: DealerComplaintStatsResDto,
  })
  @Expose()
  complaints: DealerComplaintStatsResDto;

  @ApiProperty({
    description: 'Last sync data',
    type: LastSyncResDto,
  })
  @Expose()
  lastSyncData: LastSyncResDto;
}
