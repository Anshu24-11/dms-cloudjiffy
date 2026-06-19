import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { Expose, Type } from 'class-transformer';

export class DeliveryOrderDto {
  @ApiProperty({
    example: 'D00003/1',
    description: 'Delivery order number',
  })
  @Expose()
  deliveryOrderNumber: string;

  @ApiProperty({
    example: 'D00003/1',
    description: 'Order number',
  })
  @Expose()
  orderNumber: string;

  @ApiProperty({
    example: 'Party Group - 1',
    description: 'Party group name',
  })
  @Expose()
  partyGroup: string;

  @ApiProperty({
    example: 'Party 1',
    description: 'Party name',
  })
  @Expose()
  partyName: string;

  @ApiProperty({
    example: 'Item 1',
    description: 'Item name',
  })
  @Expose()
  itemName: string;

  @ApiProperty({
    example: 'LOT001',
    description: 'Lot number',
  })
  @Expose()
  lotNumber: string;

  @ApiProperty({
    example: 100,
    description: 'Sale quantity in kilograms',
  })
  @Expose()
  saleQuantityInKgs: number;

  @ApiProperty({
    example: 100,
    description: 'Delivery order quantity in kilograms',
  })
  @Expose()
  doQuantityInKgs: number;

  @ApiProperty({
    example: 10,
    description: 'Balance quantity in kilograms',
  })
  @Expose()
  balanceQuantityInKgs: number;

  @ApiProperty({
    example: 10,
    description: 'Approved quantity in kilograms',
  })
  @Expose()
  approvedQuantityInKgs: number;

  @ApiProperty({
    example: 'Party Address 1',
    description: 'Party address',
  })
  @Expose()
  address: string;

  @ApiProperty({
    example: '27CMPP0001D1Z1',
    description: 'GST number',
  })
  @Expose()
  gst: string;

  @ApiProperty({
    example: 'Term 1',
    description: 'Payment terms',
  })
  @Expose()
  paymentTerms: string;

  @ApiProperty({
    example: 50,
    description: 'List price',
  })
  @Expose()
  listPrice: number;

  @ApiProperty({
    example: 150,
    description: 'Rate',
  })
  @Expose()
  rate: number;

  @ApiProperty({
    example: 100,
    description: 'Basic rate',
  })
  @Expose()
  basicRate: number;

  @ApiProperty({
    example: 100,
    description: 'Net rate',
  })
  @Expose()
  netRate: number;

  @ApiProperty({
    example: true,
    description: 'Advance received flag',
  })
  @Expose()
  advanceReceived: boolean;

  @ApiProperty({
    example: 'Grade 1',
    description: 'Grade',
  })
  @Expose()
  grade: string;

  @ApiProperty({
    example: 'SG1',
    description: 'Sub grade',
  })
  @Expose()
  subGrade: string;

  @ApiProperty({
    example: 10,
    description: 'Number of box pieces',
  })
  @Expose()
  boxPieces: number;

  @ApiProperty({
    example: 10,
    description: 'Number of cops/cheese',
  })
  @Expose()
  copsCheese: number;

  @ApiProperty({
    example: '2026-03-25T10:42:47.000Z',
    description: 'Delivery order date and time',
  })
  @Expose()
  doDateAndTime: string;

  @ApiProperty({
    example: 'Urgent delivery requested',
    description: 'Remark',
  })
  @Expose()
  remark: string;

  @ApiProperty({
    example: '2026-03-12T18:30:00.000Z',
    description: 'Order date',
  })
  @Expose()
  orderDate: string;

  @ApiProperty({
    example: 'p',
    description: 'Delivery order status',
  })
  @Expose()
  status: string;
}

export class GetDeliveryListResDto {
  @ApiProperty({
    example: false,
    description: 'Error flag',
  })
  @Expose()
  isError: boolean;

  @ApiProperty({
    example: 'Delivery orders fetched successfully',
    description: 'Response message',
  })
  @Expose()
  message: string;

  @ApiProperty({
    type: [DeliveryOrderDto],
    description: 'Array of delivery orders',
  })
  @Expose()
  @Type(() => DeliveryOrderDto)
  data: DeliveryOrderDto[];

  @ApiProperty({
    type: MetaDto,
    description: 'Pagination metadata',
  })
  @Expose()
  @Type(() => MetaDto)
  meta: MetaDto;
}
