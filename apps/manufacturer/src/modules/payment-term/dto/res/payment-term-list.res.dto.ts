import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class PaymentTermResDto {
  @Expose()
  @ApiProperty({ description: 'Payment Term ID' })
  id: string;

  @Expose()
  @ApiProperty({ description: 'Manufacturer code' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ description: 'Payment code' })
  paymentCode: number;

  @Expose()
  @ApiProperty({ description: 'Payment Name' })
  paymentName: string;

  @Expose()
  @ApiProperty({ description: 'Payment Percentage' })
  paymentPercentage: number;

  @Expose()
  @ApiProperty({ description: 'Payment Type' })
  paymentType: string;

  @Expose()
  @ApiProperty({ description: 'Due Days' })
  dueDays: number;

  @Expose()
  @ApiProperty({ description: 'Created at' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ description: 'Updated at' })
  updatedAt: Date;
}

export class PaymentTermListResDto {
  @Expose()
  @ApiProperty({ description: 'Is error', example: false })
  isError: boolean;

  @Expose()
  @ApiProperty({
    description: 'Message',
    example: 'List of payment terms fetched successfully',
  })
  message: string;

  @Expose()
  @ApiProperty({
    description: 'List of payment terms',
    type: [PaymentTermResDto],
  })
  data: PaymentTermResDto[];

  @Expose()
  @ApiProperty({
    description: 'Meta data',
    example: {
      total: 10,
      page: 1,
      limit: 10,
      totalPages: 1,
    },
  })
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
