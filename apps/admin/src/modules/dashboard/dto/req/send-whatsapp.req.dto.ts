import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class SendWhatsappReqDto {
  @ApiProperty({
    example: '0001',
    description: 'pass subscription code',
  })
  @IsString()
  subsCode: string;
}
