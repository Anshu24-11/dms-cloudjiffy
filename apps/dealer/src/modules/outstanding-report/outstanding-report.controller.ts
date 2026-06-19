import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { OutstandingReportService } from './outstanding-report.service';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '@shareable/auth';
import { CreateOutstandingReportFormatDto, EditFormatReqDto } from './dto/req';
import { AuthRequest } from '@shareable/interface';
import {
  CreateFormatResDto,
  GetFormatByIdResDto,
  GetFormatDropdownResDto,
  UpdatedFormatResDto,
} from './dto/res';
import { Response } from '@shareable/response.interceptor';
import { EmptyResDto } from '@shareable/dto';

@ApiTags('Outstanding Report Management')
@UseGuards(JwtGuard)
@ApiBearerAuth()
@ApiParam({
  name: 'manufacturerCode',
  description: 'Manufacturer code',
  type: String,
  required: true,
})
@Controller(':manufacturerCode/outstanding-report')
export class OutstandingReportController {
  constructor(
    private readonly outstandingReportService: OutstandingReportService,
  ) {}

  @Post('create-format')
  @ApiOperation({ summary: 'Create outstanding report format' })
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({
    description: 'Format created successfully',
    type: CreateFormatResDto,
  })
  @Response(CreateFormatResDto, 'Format created successfully')
  async createFormat(
    @Param('manufacturerCode') manufacturerCode: string,
    @Body() dto: CreateOutstandingReportFormatDto,
    @Req() req: AuthRequest,
  ): Promise<CreateFormatResDto> {
    const dealerCode = String(req.user.id);
    const dealerName = req.user.name;
    return this.outstandingReportService.createFormat(
      manufacturerCode,
      dto,
      dealerCode,
      dealerName,
    );
  }

  @Get('get-formats-dropdown')
  @ApiOperation({ summary: 'Get format list for dropdown' })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Format list dropdown fetched successfully',
    type: [GetFormatDropdownResDto],
  })
  @Response(
    GetFormatDropdownResDto,
    'Format list dropdown fetched successfully',
  )
  getFormatsDropdown(
    @Param('manufacturerCode') manufacturerCode: string,
    @Req() req: AuthRequest,
  ): Promise<GetFormatDropdownResDto[]> {
    const dealerCode = String(req.user.id);
    return this.outstandingReportService.getFormatsDropdown(
      manufacturerCode,
      dealerCode,
    );
  }

  @Get('format/:id')
  @ApiOperation({ summary: 'Get outstanding report format' })
  @ApiOkResponse({
    description: 'Outstanding report format',
    type: GetFormatByIdResDto,
  })
  @HttpCode(HttpStatus.OK)
  @Response(GetFormatByIdResDto, 'Format fetched successfully')
  @ApiParam({
    name: 'id',
    description: 'Format id',
    type: Number,
    required: true,
  })
  getFormatById(
    @Param('manufacturerCode') manufacturerCode: string,
    @Param('id') id: number,
    @Req() req: AuthRequest,
  ): Promise<GetFormatByIdResDto> {
    const dealerCode = String(req.user.id);
    return this.outstandingReportService.getFormatById(
      manufacturerCode,
      id,
      dealerCode,
    );
  }

  @Patch('edit-format/:id')
  @ApiOperation({ summary: 'Update outstanding report format' })
  @ApiOkResponse({
    description: 'Format updated successfully',
    type: UpdatedFormatResDto,
  })
  @HttpCode(HttpStatus.OK)
  @Response(UpdatedFormatResDto, 'Format updated successfully')
  @ApiParam({
    name: 'id',
    description: 'Format id',
    type: Number,
    required: true,
  })
  updateFormatById(
    @Param('manufacturerCode') manufacturerCode: string,
    @Param('id') id: number,
    @Body() dto: EditFormatReqDto,
    @Req() req: AuthRequest,
  ): Promise<UpdatedFormatResDto> {
    const dealerCode = String(req.user.id);
    const dealerName = req.user.name;
    return this.outstandingReportService.updateFormatById(
      manufacturerCode,
      id,
      dto,
      dealerCode,
      dealerName,
    );
  }

  @Delete('delete-format/:id')
  @ApiOperation({ summary: 'Delete outstanding report format' })
  @ApiOkResponse({
    description: 'Format deleted successfully',
  })
  @HttpCode(HttpStatus.OK)
  @Response(EmptyResDto, 'Format deleted successfully')
  @ApiParam({
    name: 'id',
    description: 'Format id',
    type: Number,
    required: true,
  })
  deleteFormatById(
    @Param('manufacturerCode') manufacturerCode: string,
    @Param('id') id: number,
    @Req() req: AuthRequest,
  ): Promise<void> {
    const dealerCode = String(req.user.id);
    return this.outstandingReportService.deleteFormatById(
      manufacturerCode,
      id,
      dealerCode,
    );
  }
}
