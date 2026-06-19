import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class DealerItemDto {
  @Expose()
  @ApiProperty({ example: 'D00001' })
  dealerCode: string;

  @Expose()
  @ApiProperty({ example: 'Dealer Name' })
  dealerName: string;

  @Expose()
  @ApiProperty({
    example: true,
    description: 'Flag indicating if the request is approved',
  })
  isApproved: boolean;

  @Expose()
  @ApiProperty({
    example: false,
    description: 'Flag indicating if the request is pending',
  })
  isPending: boolean;

  @Expose()
  @ApiProperty({
    example: false,
    description: 'Flag indicating if the request is rejected',
  })
  isRejected: boolean;

  @Expose()
  @ApiProperty({
    example: false,
    description: 'Flag indicating if dealer is blacklisted by manufacturer',
  })
  isBlacklisted: boolean;

  @Expose()
  @ApiProperty({
    example: false,
    description: 'Flag indicating if the request is not requested',
  })
  isNotRequested: boolean;
}

export class ManageDealerResDto {
  @Expose()
  @Type(() => DealerItemDto)
  @ApiProperty({
    type: [DealerItemDto],
    description: 'Manufacturers with approved or pending requests',
  })
  accessibleDealers: DealerItemDto[];

  @Expose()
  @Type(() => DealerItemDto)
  @ApiProperty({
    type: [DealerItemDto],
    description:
      'Manufacturers with rejected, blacklisted, or no request status',
  })
  unaccessedDealers: DealerItemDto[];
}
