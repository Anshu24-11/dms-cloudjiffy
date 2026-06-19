import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GetDealerDetailsResDto {
  @Expose()
  @ApiProperty({ example: 'DEALER NAME' })
  dealerName: string;

  @Expose()
  @ApiProperty({ example: 'DE0001' })
  dealerCode: string;

  @Expose()
  @ApiPropertyOptional({ example: '123' })
  address?: string;

  @Expose()
  @ApiProperty({ example: '7089602501' })
  mobileNumber: string;

  @Expose()
  @ApiPropertyOptional({ example: '7089602501' })
  whatsappNumber?: string;

  @Expose()
  @ApiProperty({ example: 'rahulpatel@gmail.com' })
  email: string;

  @Expose()
  @ApiProperty({ example: 1 })
  activeManufacturers: number;

  @Expose()
  @ApiProperty({ example: 1 })
  inactiveManufacturers: number;

  @Expose()
  @ApiProperty({ example: 1 })
  activeBillingParties: number;

  @Expose()
  @ApiProperty({ example: 1 })
  inactiveBillingParties: number;
}
