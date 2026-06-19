import { ApiProperty } from '@nestjs/swagger';
import { DealerOrderStatusEnum } from '@shareable/enum';
import { Expose, Type } from 'class-transformer';

// Return the database's all column names like ID, MNF_CODE, CUS_CODE, ORDER_NUMBER, ORDER_DATE, ORDER_STATUS, CREATED_AT...
export class GetOrderDataDto {
  @Expose()
  @ApiProperty({ example: '12345' })
  ID: string;

  @Expose()
  @ApiProperty({ example: 'MF001' })
  MNF_CODE: string;

  @Expose()
  @ApiProperty({ example: 'DLR001' })
  CUS_CODE: string;

  @Expose()
  @ApiProperty({ example: 1 })
  BLG_PRTY_ID: number;

  @Expose()
  @ApiProperty({ example: 'ORD-001' })
  ORD_NMBR: string;

  @Expose()
  @ApiProperty({ example: '2026-03-10' })
  ORD_DATE: Date;

  @Expose()
  @ApiProperty({ example: 'ITM01' })
  ITM_CODE: string;

  @Expose()
  @ApiProperty({ example: 'LOT-001' })
  ITM_LOTN: string;

  @Expose()
  @ApiProperty({ example: 'GRADE-A' })
  ITM_GRAD: string;

  @Expose()
  @ApiProperty({ example: 10 })
  SUB_GCOD: number;

  @Expose()
  @ApiProperty({ example: 12 })
  ITM_PCES: number;

  @Expose()
  @ApiProperty({ example: 100.5 })
  ITM_QNTY: number;

  @Expose()
  @ApiProperty({ example: 4 })
  COP_PCES: number;

  @Expose()
  @ApiProperty({ example: 250.75 })
  ITM_RATE: number;

  @Expose()
  @ApiProperty({ example: 300.0 })
  MRP_RATE: number;

  @Expose()
  @ApiProperty({ example: 2500.0 })
  ITM_AMNT: number;

  @Expose()
  @ApiProperty({ example: '2026-03-10T14:48:00.000Z' })
  ENT_DATE: Date;

  @Expose({ name: 'orderStatus' })
  @ApiProperty({
    enum: DealerOrderStatusEnum,
    example: DealerOrderStatusEnum.PENDING,
  })
  ORD_STAT: DealerOrderStatusEnum;

  @Expose()
  @ApiProperty({ example: '2026-03-11T10:00:00.000Z' })
  APP_DATE: Date;

  @Expose()
  @ApiProperty({ example: 'Some remark' })
  ORD_REMA: string;

  @Expose()
  @ApiProperty({ example: 123 })
  ORD_NMB1: number;

  @Expose()
  @ApiProperty({ example: 'GRP001' })
  GRP_CODE: string;

  @Expose()
  @ApiProperty({ example: 'PTY001' })
  ADR_CODE: string;

  @Expose()
  @ApiProperty({ example: 'REF123' })
  ORD_REFN: string;

  @Expose()
  @ApiProperty({ example: 'A' })
  APP_STAT: string;

  @Expose()
  @ApiProperty({ example: 'Approver Name' })
  APP_BYNM: string;

  @Expose()
  @ApiProperty({ example: 100.5 })
  APP_QNTY: number;

  @Expose()
  @ApiProperty({ example: 5.5 })
  AGE_PERC: number;

  @Expose()
  @ApiProperty({ example: 'DESIGN-1' })
  ITM_DEGN: string;

  @Expose()
  @ApiProperty({ example: 'RED' })
  ITM_COLN: string;

  @Expose()
  @ApiProperty({ example: 'SHADE-1' })
  SHD_NAME: string;

  @Expose()
  @ApiProperty({ example: 100 })
  BEM_ENDS: number;

  @Expose()
  @ApiProperty({ example: 45.5 })
  BEM_WDTH: number;

  @Expose()
  @ApiProperty({ example: 100.0 })
  BEM_LNTH: number;

  @Expose()
  @ApiProperty({ example: '2026-03-10T14:48:00.000Z' })
  CREATED_AT: Date;

  @Expose()
  @ApiProperty({ example: '2026-03-10T15:00:00.000Z' })
  UPDATED_AT: Date;
}

class DataPayloadDto {
  @Expose()
  @ApiProperty({ example: 'v1' })
  version: string;

  @Expose()
  @ApiProperty({ example: 'table_name' })
  table_name: string;

  @Expose()
  @ApiProperty({ example: 'CMPM0001' })
  cloud_code: string;

  @Expose()
  @ApiProperty({ type: [GetOrderDataDto] })
  @Type(() => GetOrderDataDto)
  data: GetOrderDataDto[];
}

export class GetOrdersResDto {
  @Expose()
  @ApiProperty({ example: 1 })
  status: number;

  @Expose()
  @ApiProperty({ type: DataPayloadDto, nullable: true })
  @Type(() => DataPayloadDto)
  data: DataPayloadDto | null;

  @Expose()
  @ApiProperty({ example: 'Error message' })
  error: string;
}
