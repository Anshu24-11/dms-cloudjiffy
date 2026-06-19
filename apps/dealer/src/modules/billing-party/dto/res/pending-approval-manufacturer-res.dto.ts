import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class PendingApprovalManufacturerResDto {
  @Expose()
  @ApiProperty({ example: 'MNF001' })
  manufacturerCode: string;

  @Expose()
  @ApiProperty({ example: 'Manufacturer A' })
  manufacturerName: string;

  @Expose()
  @ApiProperty({ example: 'GST0496Z01' })
  gstNumber: string | null;

  @Expose()
  @ApiProperty({ example: '123, Main Street, New Delhi' })
  address: string;
}
