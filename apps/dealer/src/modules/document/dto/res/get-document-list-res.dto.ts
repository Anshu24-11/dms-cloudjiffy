import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { DocumentTypeEnum } from '@shareable/enum';
import { Expose, Transform } from 'class-transformer';

export class DocumentDataDto {
  @ApiProperty({ example: 'CMPM0001_C001_01_T0000000000001' })
  @Expose()
  id: string;

  @ApiProperty({ example: 'DOC-1' })
  @Expose()
  documentNumber: string;

  @ApiProperty({ example: '2026-03-03T10:15:30.000Z', nullable: true })
  @Expose()
  date: Date;

  @ApiProperty({ example: 'Rajesh Sharma Traders', nullable: true })
  @Expose()
  billingPartyName: string;

  @ApiProperty({ example: 15000.5, nullable: true })
  @Expose()
  @Transform(({ value }) => Number(value))
  amount: number;

  @ApiProperty({
    example: DocumentTypeEnum.SALES_INVOICE,
    enum: DocumentTypeEnum,
    nullable: true,
  })
  @Expose()
  type: DocumentTypeEnum;

  @ApiProperty({ example: 'Tax Invoice', nullable: true })
  @Expose()
  document: string;
}

export class GetDocumentListResDto {
  @ApiProperty({ type: Boolean, example: false })
  @Expose()
  isError: boolean;

  @ApiProperty({ type: String, example: 'Document list fetched successfully' })
  @Expose()
  message: string;

  @ApiProperty({ type: [DocumentDataDto] })
  @Expose()
  data: DocumentDataDto[];

  @ApiProperty({ type: MetaDto })
  @Expose()
  meta: MetaDto;
}
