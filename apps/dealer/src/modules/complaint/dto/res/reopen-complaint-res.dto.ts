import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { ComplaintStatusEnum } from '@shareable/enum';

export class ReopenComplaintResDto {
  @Expose()
  @ApiProperty({ example: 1 })
  id: number;

  @Expose()
  @ApiProperty({ example: 'TK0001/1' })
  complaintNumber: string;

  @Expose()
  @ApiProperty({ example: ComplaintStatusEnum.OPEN, enum: ComplaintStatusEnum })
  status: ComplaintStatusEnum;

  @Expose()
  @ApiProperty({ example: '2025-04-24T05:50:00.000Z' })
  updatedAt: Date;
}
