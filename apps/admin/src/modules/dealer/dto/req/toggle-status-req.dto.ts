import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty } from 'class-validator';

export class ToggleStatusReqDto {
  @ApiProperty({ description: 'Active status to set' })
  @IsNotEmpty()
  @IsBoolean()
  isActive: boolean;
}
