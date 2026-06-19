import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsString } from 'class-validator';

export class BulkDeleteSubscriptionReqDto {
  @ApiProperty({
    description: 'Array of subscription codes to delete',
    type: [String],
    example: ['0001', '0002', '0003'],
  })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one subscription code is required' })
  @IsString({ each: true })
  subscriptionCodes: string[];
}
