import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { DocumentTypeEnum } from '@shareable/enum';

export class GetDocumentType {
  @ApiProperty({ example: DocumentTypeEnum.SALES_INVOICE })
  @Expose()
  key: string;

  @ApiProperty({ example: 'Sales Invoice' })
  @Expose()
  value: string;
}

export class GetBillingParty {
  @ApiProperty({ example: 'Rajesh Traders' })
  @Expose()
  key: string;

  @ApiProperty({ example: 'Rajesh Traders' })
  @Expose()
  value: string;
}

export class GetDocumentFiltersResDto {
  @ApiProperty({ type: [GetDocumentType] })
  @Expose()
  documentTypeData: GetDocumentType[];

  @ApiProperty({ type: [GetBillingParty] })
  @Expose()
  billingPartyData: GetBillingParty[];
}
