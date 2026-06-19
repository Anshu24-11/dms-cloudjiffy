import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class ItemNameDto {
  @ApiProperty({
    example: 'ITM001',
    description: 'Unique item code',
  })
  @Expose()
  itemCode: string;

  @ApiProperty({
    example: 'Steel Rod',
    description: 'Item name',
  })
  @Expose()
  itemName: string;
}
