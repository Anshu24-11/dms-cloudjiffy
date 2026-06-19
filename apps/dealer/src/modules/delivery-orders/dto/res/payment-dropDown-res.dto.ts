import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class PaymentTermsDropdownResDto {
  @ApiProperty({
    example: 510,
    description: 'Payment code',
  })
  @Expose()
  paymentCode: number;

  @ApiProperty({
    example: 'CD-1',
    description: 'Payment name',
  })
  @Expose()
  paymentName: string;

  @ApiProperty({
    example: 1,
    description: 'Payment percentage',
  })
  @Expose()
  paymentPercentage: number;
}
