import { PartialType } from '@nestjs/swagger';
import { CreateDealerReqDto } from './create-delaer-req.dto';

export class UpdateDealerReqDto extends PartialType(CreateDealerReqDto) {}
