import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { DealerStatusEnum } from '@shareable/enum';
import { Expose, Type } from 'class-transformer';

export class DealerDetailsDto {
  @Expose()
  @ApiProperty({ example: 'TK0001' })
  code?: string;

  @Expose()
  @ApiProperty({ example: 'John Doe Dealer' })
  dealerName?: string;

  @Expose()
  @ApiProperty({ example: 'john@example.com' })
  email?: string;

  @Expose()
  @ApiProperty({ example: '1234567890' })
  mobileNumber?: string;

  @Expose()
  @ApiProperty({ example: 'GST12345' })
  gstNumber?: string | null;

  @Expose()
  @ApiProperty({ example: '123 Main St' })
  address?: string;

  @Expose()
  @ApiProperty({ example: 'Contact Person Dealer' })
  contactPerson?: string;

  @Expose()
  @ApiProperty({ example: '1234567890' })
  whatsappNumber?: string;

  @Expose()
  @ApiProperty({ example: 'John Doe Dealer' })
  createdBy?: string;

  @Expose()
  @ApiProperty({ example: 'John Doe Dealer' })
  updatedBy?: string;
}

export class DealerListItemDto {
  @Expose()
  @ApiProperty({ example: '1' })
  id: number;

  @Expose()
  @ApiProperty({ example: 'DLR001' })
  dealerCode: string;

  @Expose()
  @ApiProperty({ example: 'MNF001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ enum: DealerStatusEnum, example: DealerStatusEnum.PENDING })
  status: DealerStatusEnum;

  @Expose()
  @ApiProperty({ example: '2026-01-21T15:17:42Z' })
  requestDate: Date;

  @Expose()
  @ApiProperty({ example: 'Please approve' })
  requestRemark?: string | null;

  @Expose()
  @ApiProperty({ type: DealerDetailsDto })
  @Type(() => DealerDetailsDto)
  dealer?: DealerDetailsDto;
}

export class GetDealersResponseDto {
  @Expose()
  @ApiProperty({ description: 'Is error', example: false })
  isError: boolean;

  @Expose()
  @ApiProperty({
    description: 'Message',
    example: 'List of companies fetched successfully',
  })
  message: string;
  @Expose()
  @ApiProperty({ type: [DealerListItemDto] })
  @Type(() => DealerListItemDto)
  data: DealerListItemDto[];

  @Expose()
  @ApiProperty({ type: MetaDto })
  @Type(() => MetaDto)
  meta: MetaDto;
}
