import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';

export class PartyDto {
  @ApiProperty({ description: 'Party Code', example: 'P00001' })
  @Expose()
  partyCode: string;

  @ApiProperty({ description: 'Party Name', example: 'Party 1' })
  @Expose()
  partyName: string;

  @ApiProperty({ description: 'Party Address', example: 'Party Address 1' })
  @Expose()
  partyAddress: string;
}

export class LotDto {
  @ApiProperty({ description: 'Lot Number', example: 'LOT001' })
  @Expose()
  lotNumber: string;
}

export class PaymentTermDto {
  @ApiProperty({ description: 'Payment Term Code', example: 1 })
  @Expose()
  paymentTermCode: number;

  @ApiProperty({ description: 'Payment Term Name', example: 'Term 1' })
  @Expose()
  paymentTermName: string;

  @ApiProperty({
    example: 1,
    description: 'Payment percentage',
  })
  @Expose()
  paymentPercentage: number;
}

export class GradeDto {
  @ApiProperty({ description: 'Grade Code', example: 'GCMP01' })
  @Expose()
  gradeCode: string;

  @ApiProperty({ description: 'Grade Name', example: 'Grade 1' })
  @Expose()
  gradeName: string;
}

export class SubGradeDto {
  @ApiProperty({ description: 'Sub Grade Code', example: 1 })
  @Expose()
  subGradeCode: number;

  @ApiProperty({ description: 'Sub Grade Name', example: 'Sub Grade 1' })
  @Expose()
  subGradeName: string;
}

export class DoDataResDto {
  @ApiProperty({ description: 'Delivery Order ID', example: 'TK0001_D00003/1' })
  @Expose()
  id: string;

  @ApiProperty({ description: 'Manufacturer Code', example: 'TK0001' })
  @Expose()
  manufacturerCode: string;

  @ApiProperty({ description: 'Billing Party ID', example: 101 })
  @Expose()
  billingPartyId: number;

  @ApiProperty({ description: 'Bill Date', example: '2026-01-15' })
  @Expose()
  billDate: string;

  @ApiProperty({ description: 'Delivery Order Number', example: 'D00003/1' })
  @Expose()
  deliveryOrderNumber: string;

  @ApiProperty({ description: 'Group Code', example: 'GRP001' })
  @Expose()
  groupCode: string;

  @ApiProperty({ description: 'Item Code', example: 'ITM001' })
  @Expose()
  itemCode: string;

  @ApiProperty({ description: 'Order Number', example: 'ORD00001' })
  @Expose()
  orderNumber: string;

  @ApiProperty({ description: 'Order Date', example: '2026-01-10' })
  @Expose()
  orderDate: string;

  @ApiProperty({ description: 'Quantity', example: 500 })
  @Expose()
  @Transform(({ value }) => Number(value))
  quantity: number;

  @ApiProperty({ description: 'Balance Quantity', example: 120 })
  @Expose()
  @Transform(({ value }) => Number(value))
  balanceQuantity: number;

  @ApiProperty({ description: 'Box Pieces', example: 24 })
  @Expose()
  boxPieces: number;

  @ApiProperty({ description: 'Order Id', example: 'TK0001_D00003/1' })
  @Expose()
  orderId: string;

  @ApiProperty({ description: 'Order Rate', example: 50 })
  @Expose()
  @Transform(({ value }) => Number(value))
  orderRate: number;

  @ApiProperty({ description: 'Item Grade', example: 'GCMP01' })
  @Expose()
  itemGrade: string;

  @ApiProperty({ description: 'Item Rate', example: 75.5 })
  @Expose()
  @Transform(({ value }) => Number(value))
  itemRate: number;

  @ApiProperty({ description: 'Sub Grade Code', example: 1 })
  @Expose()
  @Transform(({ value }) => Number(value))
  subGradeCode: number;

  @ApiProperty({ description: 'Payment Code', example: 2 })
  @Expose()
  @Transform(({ value }) => Number(value))
  paymentCode: number;

  @ApiProperty({ description: 'Advanced Received', example: true })
  @Expose()
  advancedReceived: boolean;

  @ApiProperty({ description: 'Approval Date', example: '2026-01-16' })
  @Expose()
  approvalDate: string;

  @ApiProperty({ description: 'Approved By Name', example: 'John Doe' })
  @Expose()
  approvedByName: string;

  @ApiProperty({ description: 'Approved Quantity', example: 450 })
  @Expose()
  @Transform(({ value }) => Number(value))
  approvedQuantity: number;

  @ApiProperty({
    description: 'Approval Remark',
    example: 'Approved as per request',
  })
  @Expose()
  approvalRemark: string;

  @ApiProperty({ description: 'Bill Remark', example: 'Urgent delivery' })
  @Expose()
  billRemark: string;

  @ApiProperty({ description: 'Cops Cheese', example: 12 })
  @Expose()
  @Transform(({ value }) => Number(value))
  copsCheese: number;

  @ApiProperty({ description: 'PDS Company', example: 'PDS Corp' })
  @Expose()
  pdsCompany: string;

  @ApiProperty({ description: 'PDS Branch', example: 'Branch A' })
  @Expose()
  pdsBranch: string;

  @ApiProperty({ description: 'PDS Transaction', example: 'TXN001' })
  @Expose()
  pdsTransaction: string;

  @ApiProperty({ description: 'DSP Quantity', example: 100 })
  @Expose()
  @Transform(({ value }) => Number(value))
  dspQuantity: number;

  @ApiProperty({ description: 'Bill Number 1', example: 5001 })
  @Expose()
  @Transform(({ value }) => Number(value))
  billNumber1: number;

  @ApiProperty({ description: 'Challan Number', example: 'CHN001' })
  @Expose()
  challanNumber: string;

  @ApiProperty({ description: 'Challan Date', example: '2026-01-18' })
  @Expose()
  challanDate: string;

  @ApiProperty({ description: 'Sale Quantity', example: 200 })
  @Expose()
  @Transform(({ value }) => Number(value))
  saleQuantity: number;

  @ApiProperty({ description: 'E-Way Bill Number', example: 'EWB123456' })
  @Expose()
  ewayBillNumber: string;

  @ApiProperty({ description: 'E-Way Bill Date', example: '2026-01-20' })
  @Expose()
  ewayBillDate: string;

  @ApiProperty({ description: 'Vehicle Number', example: 'MH12AB1234' })
  @Expose()
  vehicleNumber: string;

  @ApiProperty({ description: 'LR Number', example: 'LR001' })
  @Expose()
  lrNumber: string;

  @ApiProperty({ description: 'LR Date', example: '2026-01-19' })
  @Expose()
  lrDate: string;

  @ApiProperty({ description: 'E-Invoice Number', example: 'EINV00001' })
  @Expose()
  eInvoiceNumber: string;

  @ApiProperty({ description: 'Dealer Code', example: 'D00003' })
  @Expose()
  dealerCode: string;

  @ApiProperty({ description: 'Basic Rate', example: 60.0 })
  @Expose()
  @Transform(({ value }) => Number(value))
  basicRate: number;

  @ApiProperty({ description: 'MRP Rate', example: 100.0 })
  @Expose()
  @Transform(({ value }) => Number(value))
  mrpRate: number;

  @ApiProperty({ description: 'Net Rate', example: 85.0 })
  @Expose()
  @Transform(({ value }) => Number(value))
  netRate: number;

  @ApiProperty({ description: 'Approval Status', example: 'P' })
  @Expose()
  approvalStatus: string;

  @ApiProperty({ description: 'Created At', example: '2026-01-10T10:00:00Z' })
  @Expose()
  createdAt: string;

  @ApiProperty({ description: 'Updated At', example: '2026-01-15T12:00:00Z' })
  @Expose()
  updatedAt: string;

  @ApiProperty({ description: 'Lot Details', type: () => LotDto })
  @Expose()
  @Type(() => LotDto)
  lot: LotDto;
  @ApiProperty({ description: 'Party Details', type: () => PartyDto })
  @Expose()
  @Type(() => PartyDto)
  party: PartyDto;

  @ApiProperty({
    description: 'Payment Term Details',
    type: () => PaymentTermDto,
  })
  @Expose()
  @Type(() => PaymentTermDto)
  paymentTerm: PaymentTermDto;

  @ApiProperty({ description: 'Grade Details', type: () => GradeDto })
  @Expose()
  @Type(() => GradeDto)
  grade: GradeDto;

  @ApiProperty({ description: 'Sub Grade Details', type: () => SubGradeDto })
  @Expose()
  @Type(() => SubGradeDto)
  subGrade: SubGradeDto;
}
