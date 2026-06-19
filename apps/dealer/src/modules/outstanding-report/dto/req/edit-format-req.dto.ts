import { PartialType } from '@nestjs/swagger';
import { CreateOutstandingReportFormatDto } from './create-format-req.dto';

export class EditFormatReqDto extends PartialType(
  CreateOutstandingReportFormatDto,
) {}
