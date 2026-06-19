import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DeliveryOrderStatusEnum } from '@shareable/enum';
import { Expose, Transform } from 'class-transformer';

export class CreateDeliveryOrderResDto {
  @Expose()
  @ApiProperty({
    description: 'Unique identifier of the delivery order',
    example: 'TK0401_DO040011',
  })
  id: string;

  @Expose()
  @ApiProperty({ description: 'Manufacturer code', example: 'TK0001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ description: 'Billing party ID', example: 1 })
  billingPartyId: number;

  @Expose()
  @ApiProperty({
    description: 'Bill date',
    example: '2025-03-24T15:03:21.000Z',
  })
  billDate: Date;

  @Expose()
  @ApiProperty({
    description: 'Delivery order number',
    example: 'DO040011',
  })
  deliveryOrderNumber: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Group code', example: '0001' })
  groupCode?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Party code', example: 'P00001' })
  partyCode?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Item code', example: 'IT001' })
  itemCode?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Order number', example: 'D00001/1' })
  orderNumber?: string;

  @Expose()
  @ApiPropertyOptional({
    description: 'Order date',
    example: '2025-03-24T00:00:00.000Z',
  })
  orderDate?: Date;

  @Expose()
  @ApiPropertyOptional({ description: 'Scheduled quantity', example: 100 })
  quantity?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Balance quantity', example: 100 })
  balanceQuantity?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Box pieces', example: 10 })
  boxPieces?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Order ID reference', example: 501 })
  orderId?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Order rate', example: 15.5 })
  @Transform(({ value }) => Number(value))
  orderRate?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Lot number', example: 'LOT001' })
  lotNumber?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Item grade', example: 'COMP13' })
  itemGrade?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Item rate', example: 100.5 })
  @Transform(({ value }) => Number(value))
  itemRate?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Sub grade code', example: 1 })
  subGradeCode?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Payment code', example: 1 })
  paymentCode?: number;

  @Expose()
  @ApiPropertyOptional({
    description: 'Advance/commission received flag',
    example: true,
  })
  advancedReceived?: boolean;

  @Expose()
  @ApiPropertyOptional({
    description: 'Approval date',
    example: '2023-10-21T00:00:00.000Z',
  })
  approvalDate?: Date;

  @Expose()
  @ApiPropertyOptional({ description: 'Approved by name', example: 'John Doe' })
  approvedByName?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Approved quantity', example: 0 })
  approvedQuantity?: number;

  @Expose()
  @ApiPropertyOptional({
    description: 'Approval remark',
    example: 'Approved for production',
  })
  approvalRemark?: string;

  @Expose()
  @ApiPropertyOptional({
    description: 'Bill remark',
    example: 'Urgent delivery requested',
  })
  billRemark?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Cops pieces', example: 10 })
  copsPieces?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'PDS company code', example: 'PDS-COMP' })
  pdsCompany?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'PDS branch code', example: 'BR-01' })
  pdsBranch?: string;

  @Expose()
  @ApiPropertyOptional({
    description: 'PDS transaction reference',
    example: 'TXN-123',
  })
  pdsTransaction?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'PDS quantity', example: 0 })
  pdsQuantity?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Bill number sequence', example: 1 })
  billNumber1?: number;

  @Expose()
  @ApiPropertyOptional({
    description: 'Challan number',
    example: 'CH-2023-001',
  })
  challanNumber?: string;

  @Expose()
  @ApiPropertyOptional({
    description: 'Challan date',
    example: '2023-10-22T00:00:00.000Z',
  })
  challanDate?: Date;

  @Expose()
  @ApiPropertyOptional({
    description: 'Dispatched/sale quantity',
    example: 100,
  })
  saleQuantity?: number;

  @Expose()
  @ApiPropertyOptional({
    description: 'E-way bill number',
    example: 'EWB-987654321',
  })
  ewayBillNumber?: string;

  @Expose()
  @ApiPropertyOptional({
    description: 'E-way bill date',
    example: '2023-10-23T00:00:00.000Z',
  })
  ewayBillDate?: Date;

  @Expose()
  @ApiPropertyOptional({
    description: 'Vehicle number',
    example: 'MH-12-AB-1234',
  })
  vehicleNumber?: string;

  @Expose()
  @ApiPropertyOptional({ description: 'LR number', example: 'LR-5678' })
  lrNumber?: string;

  @Expose()
  @ApiPropertyOptional({
    description: 'LR date',
    example: '2023-10-24T00:00:00.000Z',
  })
  lrDate?: Date;

  @Expose()
  @ApiPropertyOptional({
    description: 'E-invoice number',
    example: 'INV-2023-0001',
  })
  eInvoiceNumber?: string;

  @Expose()
  @ApiProperty({ description: 'Dealer code', example: 'DD0022' })
  dealerCode: string;

  @Expose()
  @ApiPropertyOptional({ description: 'Basic rate', example: 100 })
  @Transform(({ value }) => Number(value))
  basicRate?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'MRP rate', example: 30 })
  @Transform(({ value }) => Number(value))
  mrpRate?: number;

  @Expose()
  @ApiPropertyOptional({ description: 'Net/schedule rate', example: 100 })
  @Transform(({ value }) => Number(value))
  netRate?: number;

  @Expose()
  @ApiProperty({
    description: 'Approval status',
    example: DeliveryOrderStatusEnum.PENDING,
    enum: DeliveryOrderStatusEnum,
  })
  approvalStatus: string;

  @Expose()
  @ApiProperty({
    description: 'Record creation timestamp',
    example: '2025-03-24T15:03:21.341Z',
  })
  createdAt: Date;

  @Expose()
  @ApiProperty({
    description: 'Record last update timestamp',
    example: '2025-03-24T15:03:21.341Z',
  })
  updatedAt: Date;
}
