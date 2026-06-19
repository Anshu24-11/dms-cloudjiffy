import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class GetDeliveryOrderDataDto {
  @Expose()
  @ApiProperty({ example: 'CMPM0001_BILL-00001' })
  ID: string;

  @Expose()
  @ApiProperty({ example: 'CMPM0001' })
  MNF_CODE: string;

  @Expose()
  @ApiProperty({ example: 1 })
  BLG_PRTY_ID: number;

  @Expose()
  @ApiProperty({ example: '2026-03-10T00:00:00.000Z' })
  BIL_DATE: Date;

  @Expose()
  @ApiProperty({ example: 'DO-001' })
  BIL_NMBR: string;

  @Expose()
  @ApiProperty({ example: 'GRP1' })
  GRP_CODE: string;

  @Expose()
  @ApiProperty({ example: 'PTY01' })
  ADR_CODE: string;

  @Expose()
  @ApiProperty({ example: 'ITM01' })
  ITM_CODE: string;

  @Expose()
  @ApiProperty({ example: 'ORD-001' })
  ORD_NMBR: string;

  @Expose()
  @ApiProperty({ example: '2026-03-10T00:00:00.000Z' })
  ORD_DATE: Date;

  @Expose()
  @ApiProperty({ example: 100.5 })
  SCH_QNTY: number;

  @Expose()
  @ApiProperty({ example: 50.25 })
  BAL_QNTY: number;

  @Expose()
  @ApiProperty({ example: 12 })
  SCH_PCES: number;

  @Expose()
  @ApiProperty({ example: 101 })
  ORD_ID: number;

  @Expose()
  @ApiProperty({ example: 250.75 })
  ORD_RATE: number;

  @Expose()
  @ApiProperty({ example: 'LOT-001' })
  LOT_NMBR: string;

  @Expose()
  @ApiProperty({ example: 'GRADE-A' })
  ITM_GRAD: string;

  @Expose()
  @ApiProperty({ example: 300.0 })
  ITM_RATE: number;

  @Expose()
  @ApiProperty({ example: 10 })
  SUB_GCOD: number;

  @Expose()
  @ApiProperty({ example: 5 })
  PAY_CODE: number;

  @Expose()
  @ApiProperty({ example: true })
  COM_REQD: boolean;

  @Expose()
  @ApiProperty({ example: '2026-03-11T10:00:00.000Z' })
  APP_DATE: Date;

  @Expose()
  @ApiProperty({ example: 'John Doe' })
  APP_BYNM: string;

  @Expose()
  @ApiProperty({ example: 100.0 })
  APP_QNTY: number;

  @Expose()
  @ApiProperty({ example: 'Approval remark here' })
  APP_REMA: string;

  @Expose()
  @ApiProperty({ example: 'Bill remark here' })
  BIL_REMA: string;

  @Expose()
  @ApiProperty({ example: 4 })
  COP_PCES: number;

  @Expose()
  @ApiProperty({ example: 'COMP' })
  PDS_COMP: string;

  @Expose()
  @ApiProperty({ example: 'B1' })
  PDS_BRAN: string;

  @Expose()
  @ApiProperty({ example: 'TXN-12345678901234' })
  PDS_TRAN: string;

  @Expose()
  @ApiProperty({ example: 75.0 })
  PDS_QNTY: number;

  @Expose()
  @ApiProperty({ example: 202601 })
  BIL_NMB1: number;

  @Expose()
  @ApiProperty({ example: 'CLN-001' })
  CLN_NMBR: string;

  @Expose()
  @ApiProperty({ example: '2026-03-12T00:00:00.000Z' })
  CLN_DATE: Date;

  @Expose()
  @ApiProperty({ example: 80.0 })
  DSP_QNTY: number;

  @Expose()
  @ApiProperty({ example: 'EWB-001' })
  EWY_NMBR: string;

  @Expose()
  @ApiProperty({ example: '2026-03-12' })
  EWY_DATE: Date;

  @Expose()
  @ApiProperty({ example: 'GJ01AB1234' })
  VEH_NMBR: string;

  @Expose()
  @ApiProperty({ example: 'LR-001' })
  LRN_NMBR: string;

  @Expose()
  @ApiProperty({ example: '2026-03-12T00:00:00.000Z' })
  LRN_DATE: Date;

  @Expose()
  @ApiProperty({ example: 'INV/2026/001' })
  EIN_NMBR: string;

  @Expose()
  @ApiProperty({ example: 'DLR01' })
  CUS_CODE: string;

  @Expose()
  @ApiProperty({ example: 290.5 })
  BAS_RATE: number;

  @Expose()
  @ApiProperty({ example: 350.0 })
  MRP_RATE: number;

  @Expose()
  @ApiProperty({ example: 310.25 })
  SCH_RATE: number;

  @Expose()
  @ApiProperty({ example: 'A' })
  APP_STAT: string;

  @Expose()
  @ApiProperty({ example: '2026-03-10T14:48:00.000Z' })
  CREATED_AT: Date;

  @Expose()
  @ApiProperty({ example: '2026-03-10T15:00:00.000Z' })
  UPDATED_AT: Date;
}

class DeliveryOrderPayloadDto {
  @Expose()
  @ApiProperty({ example: 'v1' })
  version: string;

  @Expose()
  @ApiProperty({ example: 'DLR_SCHT' })
  table_name: string;

  @Expose()
  @ApiProperty({ example: 'CMPM0001' })
  cloud_code: string;

  @Expose()
  @ApiProperty({ type: [GetDeliveryOrderDataDto] })
  @Type(() => GetDeliveryOrderDataDto)
  data: GetDeliveryOrderDataDto[];
}

export class DeliveryOrderResDto {
  @Expose()
  @ApiProperty({ example: 1 })
  status: number;

  @Expose()
  @ApiProperty({ type: DeliveryOrderPayloadDto, nullable: true })
  @Type(() => DeliveryOrderPayloadDto)
  data: DeliveryOrderPayloadDto | null;

  @Expose()
  @ApiProperty({ example: 'Error message' })
  error: string;
}
