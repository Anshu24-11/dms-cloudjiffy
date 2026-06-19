import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsString } from 'class-validator';

export class OrderDropdownResDto {
  @ApiProperty({
    example: 'CMPM0001_ORD-00001',
    description: 'Order ID',
  })
  @IsString()
  @Expose()
  id: string;

  @ApiProperty({
    example: 'ORD-00001',
    description: 'Order Number',
  })
  @IsString()
  @Expose()
  orderNumber: string;
}
