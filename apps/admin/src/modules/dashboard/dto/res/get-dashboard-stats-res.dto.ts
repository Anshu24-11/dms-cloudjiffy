import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

class StatusCountDto {
  @ApiProperty({ example: 100 })
  @Expose()
  total: number;

  @ApiProperty({ example: 80 })
  @Expose()
  active: number;

  @ApiProperty({ example: 20 })
  @Expose()
  inactive: number;
}

class SubscriptionStatsDto {
  @ApiProperty({ type: StatusCountDto })
  @Expose()
  @Type(() => StatusCountDto)
  overall: StatusCountDto;

  @ApiProperty({ type: StatusCountDto })
  @Expose()
  @Type(() => StatusCountDto)
  today: StatusCountDto;

  @ApiProperty({ type: StatusCountDto })
  @Expose()
  @Type(() => StatusCountDto)
  thisWeek: StatusCountDto;

  @ApiProperty({ type: StatusCountDto })
  @Expose()
  @Type(() => StatusCountDto)
  thisMonth: StatusCountDto;
}

export class GetDashboardStatsResDto {
  @ApiProperty({ type: StatusCountDto })
  @Expose()
  @Type(() => StatusCountDto)
  manufacturers: StatusCountDto;

  @ApiProperty({ type: StatusCountDto })
  @Expose()
  @Type(() => StatusCountDto)
  dealers: StatusCountDto;

  @ApiProperty({ type: SubscriptionStatsDto })
  @Expose()
  @Type(() => SubscriptionStatsDto)
  subscriptions: SubscriptionStatsDto;
}
