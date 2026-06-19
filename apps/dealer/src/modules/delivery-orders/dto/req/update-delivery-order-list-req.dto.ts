import { PartialType } from '@nestjs/swagger';
import { CreateDeliveryOrderDto } from './create-DO-req.dto';

export class UpdateDeliveryOrderDto extends PartialType(
  CreateDeliveryOrderDto,
) {}
