import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class SendEmailReqDto {
  @ApiProperty({
    example: '0001',
    description: 'Pass subscription codes',
  })
  @IsString()
  subsCode: string;
}
