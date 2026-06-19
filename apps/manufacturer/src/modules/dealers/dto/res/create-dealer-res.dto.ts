import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { DealerStatusEnum } from '@shareable/enum';

export class CreateDealerResDto {
  @Expose()
  @ApiProperty({ example: 'DE0001' })
  dealerCode?: string;

  @Expose()
  @ApiProperty({ example: 'deep' })
  dealerName?: string;

  @Expose()
  @ApiProperty({ example: 'GST123456AS78' })
  gstNumber?: string | null;

  @Expose()
  @ApiProperty({ example: 'Adress example' })
  address?: string;

  @Expose()
  @ApiProperty({ example: '7894561325' })
  mobileNumber?: string;

  @Expose()
  @ApiProperty({ example: 'contact person name' })
  contactPerson?: string;

  @Expose()
  @ApiProperty({ example: '9874561235' })
  whatsappNumber?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954124' })
  whatsappNumber2?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954125' })
  whatsappNumber3?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954126' })
  whatsappNumber4?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954127' })
  whatsappNumber5?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954128' })
  whatsappNumber6?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954129' })
  whatsappNumber7?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954120' })
  whatsappNumber8?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954121' })
  whatsappNumber9?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '6578954123' })
  whatsappNumber10?: string | null;

  @Expose()
  @ApiProperty({ example: 'deep@gmail.com' })
  email?: string;

  @Expose()
  @ApiProperty({ example: false })
  isActive?: boolean;

  @Expose()
  @ApiProperty({ example: 'ADMIN NAME' })
  createdBy?: string;

  @Expose()
  @ApiProperty({ example: 'ADMIN' })
  updatedBy?: string | null;

  @Expose()
  @ApiProperty({ enum: DealerStatusEnum, example: DealerStatusEnum.PENDING })
  status: DealerStatusEnum;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  requestDate: Date;

  @Expose()
  @ApiProperty({ enum: DealerStatusEnum, example: DealerStatusEnum.PENDING })
  dealerRequestStatus: DealerStatusEnum;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  dealerRequestCreatedAt: Date;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  dealerRequestUpdatedAt: Date;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  updatedAt: Date;
}
