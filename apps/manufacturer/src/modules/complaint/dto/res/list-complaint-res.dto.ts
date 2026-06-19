import { Expose, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ComplaintStatusEnum } from '@shareable/enum';
import { MetaDto } from '@shareable/dto';

export class ComplaintListItemDto {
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
  @ApiPropertyOptional({ example: 'Detailed description of the complaint' })
  complaintDescription: string;

  @Expose()
  @ApiPropertyOptional({ example: 'Rahul Patel' })
  concernPersonName: string;

  @Expose()
  @ApiPropertyOptional({ example: '9588541023' })
  contactNumber: string;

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
  @ApiPropertyOptional({ example: '98745' })
  referenceInvoiceNo: string;

  @Expose()
  @ApiPropertyOptional({ example: '2025-04-24' })
  invoiceDate: Date;

  @Expose()
  @ApiProperty({ example: 'admin-user-id' })
  createdBy: string;

  @Expose()
  @ApiProperty({ example: '2025-04-24T05:50:00.000Z' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: 'John Dealer' })
  dealerName: string;
}

export class ListComplaintResDto {
  @Expose()
  @ApiProperty({ example: true })
  isError: boolean;

  @Expose()
  @ApiProperty({ example: 'Complaint list fetched successfully' })
  message: string;

  @Expose()
  @Type(() => ComplaintListItemDto)
  @ApiProperty({ type: [ComplaintListItemDto] })
  data: ComplaintListItemDto[];

  @Expose()
  @Type(() => MetaDto)
  @ApiProperty({ type: MetaDto })
  meta: MetaDto;
}
