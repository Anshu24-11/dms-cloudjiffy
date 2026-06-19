import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GetManufacturerDetailsResDto {
  @Expose()
  @ApiProperty({ example: 'KIA INTERNATIONAL' })
  manufacturerName: string;

  @Expose()
  @ApiProperty({ example: 'KI0003' })
  manufacturerCode: string;

  @Expose()
  @ApiPropertyOptional({ example: 'BANGALORE' })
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
  activeSubscriptions: number;

  @Expose()
  @ApiProperty({ example: 1 })
  inactiveSubscriptions: number;

  @Expose()
  @ApiProperty({ example: 1 })
  activeDealers: number;

  @Expose()
  @ApiProperty({ example: 1 })
  inactiveDealers: number;
}
