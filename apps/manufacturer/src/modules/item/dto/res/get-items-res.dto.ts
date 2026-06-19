import { ApiProperty } from '@nestjs/swagger';
import { MetaDto } from '@shareable/dto';
import { Expose } from 'class-transformer';

export class ItemDto {
  @ApiProperty({
    example: 'CMPM0001_IT001',
    description: 'Item Id',
  })
  @Expose()
  id: string;

  @ApiProperty({
    example: 'ITM001',
    description: 'Item code',
  })
  @Expose()
  itemCode: string;

  @ApiProperty({
    example: 'Item 1',
    description: 'Item name',
  })
  @Expose()
  itemName: string;

  @ApiProperty({
    example: 'HSN001',
    description: 'HSN code',
  })
  @Expose()
  hsnCode: string;

  @ApiProperty({
    example: '3',
    description: 'Item Unit',
  })
  @Expose()
  itemUnit: string;

  @ApiProperty({
    example: 'Group A',
    description: 'Item Group',
  })
  @Expose()
  itemGroup: string;

  @ApiProperty({
    example: 'Category X',
    description: 'Item Category',
  })
  @Expose()
  itemCategory: string;

  @ApiProperty({
    example: true,
    description: 'Item status',
  })
  @Expose()
  isActive: boolean;
}

export class GetItemsResDto {
  @ApiProperty({
    example: false,
    description: 'Error status',
  })
  @Expose()
  isError: boolean;

  @ApiProperty({
    example: 'List of items fetched successfully',
    description: 'Success message',
  })
  @Expose()
  message: string;

  @ApiProperty({
    type: [ItemDto],
  })
  @Expose()
  data: ItemDto[];
  @ApiProperty({
    type: MetaDto,
  })
  @Expose()
  meta: MetaDto;
}
