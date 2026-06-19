import { ApiProperty } from '@nestjs/swagger';
import { DeliveryOrderStatusEnum } from '@shareable/enum';
import { Expose, Type } from 'class-transformer';

export class OrderDetailBillingPartyDto {
  @ApiProperty({
    description: 'The unique identifier for the billing party',
    example: '101',
  })
  @Expose()
  id: string;

  @ApiProperty({
    description: 'The name of the billing party',
    example: 'John Doe Enterprise',
  })
  @Expose()
  partyName: string;
}

export class OrderDetailItemDto {
  @ApiProperty({
    description: 'The code representing the item',
    example: 'ITM001',
  })
  @Expose()
  itemCode: string;

  @ApiProperty({
    description: 'The name of the item',
    example: 'Polyester Yarn',
  })
  @Expose()
  itemName: string;
}

export class OrderDetailPartyGroupDto {
  @ApiProperty({
    description: 'The code of the party group',
    example: 'GRP001',
  })
  @Expose()
  groupCode: string;

  @ApiProperty({
    description: 'The name of the party group',
    example: 'Wholesalers',
  })
  @Expose()
  groupName: string;
}

export class OrderDetailPartyDto {
  @ApiProperty({
    description: 'The unique code for the party',
    example: 'PRTY001',
  })
  @Expose()
  partyCode: string;

  @ApiProperty({
    description: 'The name of the party',
    example: 'Main Distributor',
  })
  @Expose()
  partyName: string;

  @ApiProperty({
    description: 'The address of the party',
    example: '123 Main St',
  })
  @Expose()
  partyAddress: string;
}

export class OrderDetailLotDto {
  @ApiProperty({
    description: 'The unique code for the lot',
    example: 'LOT-001',
  })
  @Expose()
  lotNumber: string;
}

export class OrderDetailResDto {
  @ApiProperty({
    description: 'Unique identifier for the order',
    example: 'TK001_D00003/1',
  })
  @Expose()
  id: string;

  @ApiProperty({ description: 'Manufacturer code', example: 'TK0001' })
  @Expose()
  manufacturerCode: string;

  @ApiProperty({ description: 'Dealer code', example: 'D0001' })
  @Expose()
  dealerCode: string;

  @ApiProperty({ description: 'The order number', example: 'D00003/1' })
  @Expose()
  orderNumber: string;

  @ApiProperty({
    description: 'The date the order was placed',
    example: '2024-03-27',
  })
  @Expose()
  orderDate: string;

  @ApiProperty({ description: 'Number of pieces in a box', example: 12 })
  @Expose()
  boxPieces: number;

  @ApiProperty({
    description: 'Total quantity of items ordered',
    example: 100.5,
  })
  @Expose()
  @Type(() => Number)
  itemQuantity: number;

  @ApiProperty({ description: 'Number of pieces per cop', example: 50 })
  @Expose()
  copsPieces: number;

  @ApiProperty({ description: 'Rate per item', example: 15.75 })
  @Expose()
  @Type(() => Number)
  itemRate: number;

  @ApiProperty({ description: 'Maximum Retail Price rate', example: 20.0 })
  @Expose()
  @Type(() => Number)
  mrpRate: number;

  @ApiProperty({ description: 'Total amount for the item', example: 1582.88 })
  @Expose()
  @Type(() => Number)
  itemAmount: number;

  @ApiProperty({
    description: 'Timestamp when the order was entered',
    example: '2024-03-27T10:00:00Z',
  })
  @Expose()
  entryDate: string;

  @ApiProperty({ description: 'Current status of the order', example: 'P' })
  @Expose()
  orderStatus: string;

  @ApiProperty({
    description: 'Date the order was approved',
    example: '2024-03-27T12:00:00Z',
  })
  @Expose()
  approvalDate: string;

  @ApiProperty({
    description: 'Remarks added to the order',
    example: 'Urgent delivery required',
  })
  @Expose()
  orderRemark: string;

  @ApiProperty({ description: 'Alternative order number', example: 54321 })
  @Expose()
  orderNumber1: number;

  @ApiProperty({
    description: 'Reference number for the order',
    example: 'REF-99',
  })
  @Expose()
  orderRefNumber: string;

  @ApiProperty({ description: 'Approval status code', example: 'A' })
  @Expose()
  approvalStatus: DeliveryOrderStatusEnum;

  @ApiProperty({
    description: 'Name of the person who approved the order',
    example: 'Admin User',
  })
  @Expose()
  approvedByName: string;

  @ApiProperty({
    description: 'Quantity that has been approved',
    example: 100.0,
  })
  @Expose()
  @Type(() => Number)
  approvedQuantity: number;

  @ApiProperty({ description: 'Age percentage for the order', example: 5.5 })
  @Expose()
  @Type(() => Number)
  agePercentage: number;

  @ApiProperty({
    description: 'Design identifier for the item',
    example: 'DSGN-01',
  })
  @Expose()
  itemDesign: string;

  @ApiProperty({ description: 'Color of the item', example: 'Red' })
  @Expose()
  itemColor: string;

  @ApiProperty({
    description: 'Shade name for the item color',
    example: 'Crimson',
  })
  @Expose()
  shadeName: string;

  @ApiProperty({ description: 'Number of beam ends', example: 100 })
  @Expose()
  beamEnds: number;

  @ApiProperty({ description: 'Width of the beam', example: 150.5 })
  @Expose()
  @Type(() => Number)
  beamWidth: number;

  @ApiProperty({ description: 'Length of the beam', example: 3000.0 })
  @Expose()
  @Type(() => Number)
  beamLength: number;

  @ApiProperty({
    description: 'Creation timestamp',
    example: '2024-03-27T08:00:00Z',
  })
  @Expose()
  createdAt: string;

  @ApiProperty({
    description: 'Last update timestamp',
    example: '2024-03-27T09:00:00Z',
  })
  @Expose()
  updatedAt: string;

  @ApiProperty({
    description: 'Billing party details',
    type: () => OrderDetailBillingPartyDto,
  })
  @Expose()
  @Type(() => OrderDetailBillingPartyDto)
  billingParty: OrderDetailBillingPartyDto;

  @ApiProperty({ description: 'Item details', type: () => OrderDetailItemDto })
  @Expose()
  item: OrderDetailItemDto;

  @ApiProperty({ description: 'GST rate applied to the item', example: 18.0 })
  @Expose()
  @Type(() => Number)
  gstRate: number;

  @ApiProperty({
    description: 'Lot number for the item',
    type: () => OrderDetailLotDto,
  })
  @Expose()
  lot: OrderDetailLotDto;

  @ApiProperty({
    description: 'Party group details',
    type: () => OrderDetailPartyGroupDto,
  })
  @Expose()
  partyGroup: OrderDetailPartyGroupDto;

  @ApiProperty({
    description: 'Party details',
    type: () => OrderDetailPartyDto,
  })
  @Expose()
  party: OrderDetailPartyDto;

  @ApiProperty({ description: 'Total quantity sold', example: 80.0 })
  @Expose()
  @Type(() => Number)
  saleQuantity: number;

  @ApiProperty({ description: 'Quantity in Delivery Order', example: 100.0 })
  @Expose()
  @Type(() => Number)
  doQuantity: number;

  @ApiProperty({ description: 'Remaining balance quantity', example: 20.5 })
  @Expose()
  @Type(() => Number)
  balanceQuantity: number;
}
