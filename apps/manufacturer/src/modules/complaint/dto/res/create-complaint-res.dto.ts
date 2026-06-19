import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ComplaintStatusEnum } from '@shareable/enum';

export class CreateComplaintResDto {
  @Expose()
  @ApiProperty({ example: 1 })
  id: number;

  @Expose()
  @ApiProperty({ example: 'MNF001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ example: 'TK0001/1' })
  complaintNumber: string;

  @Expose()
  @ApiProperty({ example: '2025-04-24' })
  complaintDate: Date;

  @Expose()
  @ApiPropertyOptional({ example: '05:50' })
  complaintTime: string;

  @Expose()
  @ApiProperty({ example: 'Broken Product' })
  complaintType: string;

  @Expose()
  @ApiPropertyOptional({ example: 'Lorem Ipsum is simply dummy text' })
  complaintDescription: string;

  @Expose()
  @ApiPropertyOptional({ example: 'Rahul Patel' })
  concernPersonName: string;

  @Expose()
  @ApiPropertyOptional({ example: '9588541023' })
  contactNumber: string;

  @Expose()
  @ApiPropertyOptional({ example: '98745' })
  referenceInvoiceNo: string;

  @Expose()
  @ApiPropertyOptional({ example: '2025-04-24' })
  invoiceDate: Date;

  @Expose()
  @ApiPropertyOptional({ example: 'DLR001' })
  dealerCode: string;

  @Expose()
  @ApiPropertyOptional({ example: 'Divyesh' })
  complaintBy: string;

  @Expose()
  @ApiProperty({
    example: ComplaintStatusEnum.PENDING,
    enum: ComplaintStatusEnum,
  })
  status: ComplaintStatusEnum;

  @Expose()
  @ApiProperty({ example: 'admin-user-id' })
  createdBy: string;

  @Expose()
  @ApiProperty({ example: '2025-04-24T05:50:00.000Z' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: '2025-04-24T05:50:00.000Z' })
  updatedAt: Date;
}
