import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class PendingOrdersSummaryDto {
  @Expose()
  @ApiProperty({
    description: 'Total count of pending orders for this manufacturer',
    example: 42,
  })
  totalPendingOrders: number;

  @Expose()
  @ApiProperty({
    description: 'Sum of item quantities across all pending orders',
    example: 3500.5,
  })
  totalPendingQuantity: number;
}

export class PendingComplaintsSummaryDto {
  @Expose()
  @ApiProperty({
    description: 'Total number of pending complaints for this manufacturer',
    example: 7,
  })
  totalPendingComplaints: number;
}

export class DealerStatusSummaryDto {
  @Expose()
  @ApiProperty({
    description: 'Number of active dealers associated with this manufacturer',
    example: 18,
  })
  active: number;

  @Expose()
  @ApiProperty({
    description: 'Number of inactive dealers associated with this manufacturer',
    example: 4,
  })
  inactive: number;
}

export class DashboardStatsResDto {
  @Expose()
  @Type(() => PendingOrdersSummaryDto)
  @ApiProperty({
    description: 'Pending orders count and total quantity',
    type: PendingOrdersSummaryDto,
  })
  orders: PendingOrdersSummaryDto;

  @Expose()
  @Type(() => PendingComplaintsSummaryDto)
  @ApiProperty({
    description: 'Pending complaints count',
    type: PendingComplaintsSummaryDto,
  })
  complaints: PendingComplaintsSummaryDto;

  @Expose()
  @Type(() => DealerStatusSummaryDto)
  @ApiProperty({
    description: 'Active vs Inactive dealer breakdown',
    type: DealerStatusSummaryDto,
  })
  dealers: DealerStatusSummaryDto;

  @Expose()
  @ApiPropertyOptional({
    description: 'Date and time of the most recent sync across all tables',
    example: '2024-06-10T10:30:00.000Z',
    nullable: true,
  })
  lastSyncAt: Date | null;
}
