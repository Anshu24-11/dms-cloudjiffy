import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class AddDealersReqDto {
  @ApiProperty({
    description: 'Array of dealer codes to add to the subscription',
    example: ['DLR001', 'DLR002'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  dealerCodes: string[];
}
