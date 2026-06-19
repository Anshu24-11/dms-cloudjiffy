import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ManufacturerItemDto {
  @Expose()
  @ApiProperty({ example: 'MNF001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ example: 'Manufacturer Name' })
  manufacturerName: string;

  @Expose()
  @ApiProperty({
    example: false,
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

export class ManageManufacturerResDto {
  @Expose()
  @Type(() => ManufacturerItemDto)
  @ApiProperty({
    type: [ManufacturerItemDto],
    description: 'Manufacturers with approved or pending requests',
  })
  accessibleManufacturers: ManufacturerItemDto[];

  @Expose()
  @Type(() => ManufacturerItemDto)
  @ApiProperty({
    type: [ManufacturerItemDto],
    description:
      'Manufacturers with rejected, blacklisted, or no request status',
  })
  unaccessedManufacturers: ManufacturerItemDto[];
}
