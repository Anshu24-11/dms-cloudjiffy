import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { Expose } from 'class-transformer';

export class ListLotResDto {
  @Expose()
  @ApiProperty({
    example: 'CMPS0001_LOT-00001',
    description: 'Lot ID',
  })
  id: string;

  @Expose()
  @ApiProperty({
    example: 'LOT-00001',
    description: 'Lot number',
  })
  lotNumber: string;

  @ApiProperty({
    example: 'Item 1',
    description: 'Item name',
  })
  @Expose()
  itemName: string;

  @ApiProperty({
    example: true,
    description: 'Is active',
  })
  @Expose()
  isActive: boolean;
}

export class LotListResDto {
  @ApiProperty({
    example: false,
    description: 'Error status',
  })
  @Expose()
  isError: boolean;

  @ApiProperty({
    example: 'List of lots fetched successfully',
    description: 'Error message',
  })
  @Expose()
  message: string;

  @ApiProperty({
    type: [ListLotResDto],
  })
  @Expose()
  data: ListLotResDto[];
  @ApiProperty({
    type: MetaDto,
  })
  @Expose()
  meta: MetaDto;
}
