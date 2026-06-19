import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { CreateBillingPartyDto } from './create-billing-party.dto';

export class UpdateBillingPartyDto extends PartialType(CreateBillingPartyDto) {
  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
