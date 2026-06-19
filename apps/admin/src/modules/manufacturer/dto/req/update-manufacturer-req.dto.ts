import { PartialType } from '@nestjs/swagger';
import { CreateManufacturerReqDto } from './create-manufacturer-req.dto';

export class UpdateManufacturerReqDto extends PartialType(
  CreateManufacturerReqDto,
) {}
