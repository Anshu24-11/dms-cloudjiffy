import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateOrderDto } from './create-order-req.dto';

export class updateOrderDto extends PartialType(
  OmitType(CreateOrderDto, ['manufacturerCode'] as const),
) {}
