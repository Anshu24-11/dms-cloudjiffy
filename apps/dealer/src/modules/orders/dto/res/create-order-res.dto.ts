import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrderResDto {
  @Expose()
  @ApiProperty({
    example: 'CMPM0001_D00013/2',
    description: 'Unique identifier for the order',
  })
  id: string;

  @Expose()
  @ApiProperty({
    example: 'CMPM0001',
    description: 'Manufacturer code associated with the order',
  })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({
    example: 'D00013',
    description: 'Dealer code placing the order',
  })
  dealerCode: string;

  @Expose()
  @ApiProperty({
    example: 101,
    description: 'Identifier for the billing party',
  })
  billingPartyId: number;

  @Expose()
  @ApiProperty({
    example: 'D00013/2',
    description: 'Order number assigned by the system',
  })
  orderNumber: string;

  @Expose()
  @ApiProperty({
    example: '2026-03-10',
    description: 'Date when the order was placed',
  })
  orderDate: Date;

  @Expose()
  @ApiProperty({
    example: 'IT013',
    description: 'Code representing the ordered item',
  })
  itemCode: string;

  @Expose()
  @ApiProperty({
    example: 'LOT-00013',
    description: 'Lot number of the ordered item',
  })
  lotNumber: string;

  @Expose()
  @ApiProperty({
    example: 'GCMP13',
    description: 'Grade of the item',
  })
  itemGrade: string;

  @Expose()
  @ApiProperty({
    example: 101,
    description: 'Sub-grade code of the item',
  })
  subGradeCode: number;

  @Expose()
  @ApiProperty({
    example: 50,
    description: 'Number of pieces per box',
  })
  boxPieces: number;

  @Expose()
  @ApiProperty({
    example: 1200.5,
    description: 'Total quantity ordered',
  })
  itemQuantity: number;

  @Expose()
  @ApiProperty({
    example: 10,
    description: 'Number of cops pieces',
  })
  copsPieces: number;

  @Expose()
  @ApiProperty({
    example: 250.75,
    description: 'Rate per item',
  })
  itemRate: number;

  @Expose()
  @ApiProperty({
    example: 300.0,
    description: 'Maximum retail price of the item',
  })
  mrpRate: number;

  @Expose()
  @ApiProperty({
    example: 300900.0,
    description: 'Total amount calculated for the item',
  })
  itemAmount: number;

  @Expose()
  @ApiProperty({
    example: '2026-03-10T10:30:00.000Z',
    description: 'Timestamp when the order entry was created',
  })
  entryDate: Date;

  @Expose()
  @ApiProperty({
    example: 'P',
    description: 'Current status of the order (P = Pending, A = Approved)',
  })
  orderStatus: string;

  @Expose()
  @ApiPropertyOptional({
    example: '2026-03-11T10:30:00.000Z',
    description: 'Date when the order was approved',
  })
  approvalDate?: Date;

  @Expose()
  @ApiProperty({
    example: 'Urgent delivery required',
    description: 'Remarks or notes related to the order',
  })
  orderRemark: string;

  @Expose()
  @ApiProperty({
    example: 2,
    description: 'Sequential order number for the dealer',
  })
  orderNumber1: number;

  @Expose()
  @ApiPropertyOptional({
    example: 'GRP001',
    description: 'Party group code associated with the order',
  })
  groupCode?: string;

  @Expose()
  @ApiPropertyOptional({
    example: 'P00013',
    description: 'Party code associated with the order',
  })
  partyCode?: string;

  @Expose()
  @ApiPropertyOptional({
    example: 'REF-2026-01',
    description: 'Reference number linked to the order',
  })
  orderRefNumber?: string;

  @Expose()
  @ApiPropertyOptional({
    example: 'A',
    description: 'Approval status (A = Approved, R = Rejected)',
  })
  approvalStatus?: string;

  @Expose()
  @ApiPropertyOptional({
    example: 'Admin User',
    description: 'Name of the person who approved the order',
  })
  approvedByName?: string;

  @Expose()
  @ApiProperty({
    example: 1200.5,
    description: 'Approved quantity for the order',
  })
  approvedQuantity: number;

  @Expose()
  @ApiPropertyOptional({
    example: 5.5,
    description: 'Age percentage applied to the order',
  })
  agePercentage?: number;

  @Expose()
  @ApiPropertyOptional({
    example: 'Striped',
    description: 'Design of the item',
  })
  itemDesign?: string;

  @Expose()
  @ApiPropertyOptional({
    example: 'Blue',
    description: 'Color of the item',
  })
  itemColor?: string;

  @Expose()
  @ApiPropertyOptional({
    example: 'Dark Blue',
    description: 'Shade name of the item',
  })
  shadeName?: string;

  @Expose()
  @ApiPropertyOptional({
    example: 8,
    description: 'Number of beam ends',
  })
  beamEnds?: number;

  @Expose()
  @ApiPropertyOptional({
    example: 45.5,
    description: 'Beam width measurement',
  })
  beamWidth?: number;

  @Expose()
  @ApiPropertyOptional({
    example: 120.0,
    description: 'Beam length measurement',
  })
  beamLength?: number;

  @Expose()
  @ApiProperty({
    example: '2026-03-10T10:30:00.000Z',
    description: 'Timestamp when the order record was created',
  })
  createdAt: Date;

  @Expose()
  @ApiProperty({
    example: '2026-03-10T10:30:00.000Z',
    description: 'Timestamp when the order record was last updated',
  })
  updatedAt: Date;
}
