import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { SubscriptionTypeEnum } from '@shareable/enum';
import { Expose } from 'class-transformer';

export class SubscriptionListDataDto {
  @Expose()
  @ApiProperty({ example: '0001' })
  subscriptionCode?: string;

  @Expose()
  @ApiProperty({ example: 100 })
  allowedDealersNumber?: number;

  @Expose()
  @ApiProperty({
    example: SubscriptionTypeEnum.YEARLY,
    enum: SubscriptionTypeEnum,
  })
  subscriptionType?: SubscriptionTypeEnum;

  @Expose()
  @ApiProperty({ example: '2026-01-01T00:00:00.000Z' })
  startDate?: Date;

  @Expose()
  @ApiProperty({ example: '2026-12-31T23:59:59.999Z' })
  endDate?: Date;

  @Expose()
  @ApiProperty({ example: 'INV001' })
  invoiceNumber?: string;

  @Expose()
  @ApiProperty({ example: '2026-01-01T00:00:00.000Z' })
  invoiceDate?: Date;

  @Expose()
  @ApiProperty({ example: true })
  isActive?: boolean;

  @Expose()
  @ApiProperty({ example: 'ADMIN NAME' })
  createdBy?: string;

  @Expose()
  @ApiPropertyOptional({ example: null })
  updatedBy?: string | null;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  updatedAt: Date;
}

export class SubscriptionListResDto {
  @ApiProperty({ example: false })
  @Expose()
  isError: boolean;

  @ApiProperty({ example: 'Subscriptions List fetched successfully' })
  @Expose()
  message: string;

  @Expose()
  @ApiProperty({
    type: [SubscriptionListDataDto],
  })
  data: SubscriptionListDataDto[];

  @ApiProperty({
    type: MetaDto,
  })
  @Expose()
  meta: MetaDto;
}
