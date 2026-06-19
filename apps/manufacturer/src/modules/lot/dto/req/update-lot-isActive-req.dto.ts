import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty } from 'class-validator';

export class UpdateLotIsActiveReqDto {
  @ApiProperty({ required: true, description: 'Is active required' })
  @IsBoolean()
  @IsNotEmpty()
  isActive: boolean;
}
