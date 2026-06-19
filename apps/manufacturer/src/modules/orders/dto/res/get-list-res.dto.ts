import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class GetListItem {
  @ApiProperty({ example: 'IT0001', description: 'Item code' })
  @Expose()
  itemCode: string;

  @ApiProperty({ example: 'Item 1', description: 'Item name' })
  @Expose()
  itemName: string;
}

export class GetListDealer {
  @ApiProperty({ example: 'DL0001', description: 'Dealer code' })
  @Expose()
  dealerCode: string;

  @ApiProperty({ example: 'Dealer 1', description: 'Dealer name' })
  @Expose()
  dealerName: string;
}

export class GetStatus {
  @ApiProperty({ example: 'Pending', description: 'Status key' })
  @Expose()
  key: string;

  @ApiProperty({ example: 'P', description: 'Status value' })
  @Expose()
  value: string;
}

export class GetFiltersResDto {
  @ApiProperty({ type: [GetListItem] })
  @Expose()
  itemData: GetListItem[];

  @ApiProperty({ type: [GetListDealer] })
  @Expose()
  dealerData: GetListDealer[];

  @ApiProperty({ type: [GetStatus] })
  @Expose()
  statusData: GetStatus[];
}
