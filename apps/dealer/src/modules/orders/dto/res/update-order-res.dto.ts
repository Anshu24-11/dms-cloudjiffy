import { PartialType } from '@nestjs/swagger';
import { CreateOrderResDto } from './create-order-res.dto';

export class updateOrderResDto extends PartialType(CreateOrderResDto) {}
