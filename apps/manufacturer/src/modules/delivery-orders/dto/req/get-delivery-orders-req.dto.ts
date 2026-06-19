import { DealerOrderStatusEnum } from '@shareable/enum';
import { IsNotEmpty, IsString, IsEnum, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetDeliveryOrdersReqDto {
  @ApiProperty({
    example: '01-03-2026',
    description: 'Start date of the range',
  })
  @IsNotEmpty()
  @Matches(/^\d{2}-\d{2}-\d{4}$/, {
    message: 'from_date must be in DD-MM-YYYY format',
  })
  @IsString()
  from_date: string;

  @ApiProperty({
    example: '10-03-2026',
    description: 'End date of the range',
  })
  @Matches(/^\d{2}-\d{2}-\d{4}$/, {
    message: 'to_date must be in DD-MM-YYYY format',
  })
  @IsNotEmpty()
  @IsString()
  to_date: string;

  @ApiProperty({
    example: 'CMPM0001',
    description: 'Manufacturer code',
  })
  @IsNotEmpty()
  @IsString()
  manufacturer_code: string;

  @ApiProperty({
    enum: DealerOrderStatusEnum,
    example: DealerOrderStatusEnum.PENDING,
  })
  @IsNotEmpty()
  @IsEnum(DealerOrderStatusEnum, {
    message: 'status must be pending, hold, approved, or rejected',
  })
  status: DealerOrderStatusEnum;
}
