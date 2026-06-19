import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class DealerOptionDto {
  @Expose()
  @ApiProperty({ example: 'MD0001' })
  dealerCode: string;

  @Expose()
  @ApiProperty({ example: 'Metro Auto Dealers' })
  dealerName: string;
}

export class GetDealersByManufacturerResDto {
  @Expose()
  @ApiProperty({
    type: [DealerOptionDto],
    description: 'List of dealers associated with the manufacturer',
  })
  dealers: DealerOptionDto[];
}
