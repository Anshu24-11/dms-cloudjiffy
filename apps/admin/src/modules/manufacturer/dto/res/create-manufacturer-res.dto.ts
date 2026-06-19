import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateManufacturerResDto {
  @Expose()
  @ApiProperty({ example: 'DE0001' })
  manufacturerCode?: string;

  @Expose()
  @ApiProperty({ example: 'deep' })
  manufacturerName?: string;

  @Expose()
  @ApiProperty({ example: '6541236987598741236' })
  gstNumber?: string | null;

  @Expose()
  @ApiPropertyOptional({ example: '123' })
  address?: string;

  @Expose()
  @ApiProperty({ example: '6578453245' })
  mobileNumber?: string;

  @Expose()
  @ApiPropertyOptional({ example: 'jay' })
  contactPerson?: string;

  @Expose()
  @ApiPropertyOptional({ example: '6578954123' })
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

  // @Expose()
  // @ApiProperty({ example: '123456' })
  // password?: string;

  @Expose()
  @ApiProperty({ example: false })
  isActive?: boolean;

  // @Expose()
  // @ApiProperty({ example: [], type: [String] })
  // subscriptionsCodes?: string[];

  // @Expose()
  // @ApiProperty({ example: [], type: [String] })
  // dealerCodes?: string[];

  @Expose()
  @ApiProperty({ example: 'ADMIN NAME' })
  createdBy?: string;

  @Expose()
  @ApiPropertyOptional({ example: null })
  updatedBy?: string | null;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: '2026-01-02T04:34:12.009Z' })
  updatedAt: Date;
}
