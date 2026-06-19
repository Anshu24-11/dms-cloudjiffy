import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ComplaintService } from './complaint.service';
import {
  CreateComplaintDto,
  UpdateComplaintDto,
  ListComplaintDto,
  DeleteComplaintDto,
  CreateActionLogDto,
  CloseComplaintDto,
} from './dto/req';
import { JwtGuard } from '@shareable/auth';
import { AuthRequest } from '@shareable/interface';
import { Response } from '@shareable/response.interceptor';
import {
  CreateComplaintResDto,
  ListComplaintResDto,
  GetComplaintResDto,
  UpdateComplaintResDto,
  OpenComplaintResDto,
  CloseComplaintResDto,
  ReopenComplaintResDto,
  AddActionLogResDto,
  GetActionLogsResDto,
  DealerDropdownResDto,
} from './dto/res';
import { EmptyResDto } from '@shareable/dto';

@ApiTags('Complaint Management')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('complaint')
export class ComplaintController {
  constructor(private readonly complaintService: ComplaintService) {}

  // ==================== COMPLAINT ENDPOINTS ====================

  @Post('add')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add new complaint' })
  @ApiResponse({
    status: 201,
    description: 'Complaint created successfully',
    type: CreateComplaintResDto,
  })
  @ApiResponse({ status: 404, description: 'Dealer not found' })
  @Response(CreateComplaintResDto, 'Complaint created successfully')
  async create(
    @Body() dto: CreateComplaintDto,
    @Req() req: AuthRequest,
  ): Promise<CreateComplaintResDto> {
    return this.complaintService.createComplaint(dto, req);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List complaints with search, filter, and pagination',
  })
  @ApiResponse({
    status: 200,
    description: 'List of complaints fetched successfully',
    type: ListComplaintResDto,
  })
  async findAll(
    @Query() query: ListComplaintDto,
    @Req() req: AuthRequest,
  ): Promise<ListComplaintResDto> {
    return this.complaintService.findAll(query, String(req?.user?.id));
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get single complaint by ID' })
  @ApiParam({ name: 'id', description: 'Complaint ID ', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Complaint fetched successfully',
    type: GetComplaintResDto,
  })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(GetComplaintResDto, 'Complaint fetched successfully')
  async findOne(@Param('id') id: number): Promise<GetComplaintResDto> {
    return this.complaintService.findOne(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update complaint (only when status is PENDING)' })
  @ApiParam({ name: 'id', description: 'Complaint ID ', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Complaint updated successfully',
    type: UpdateComplaintResDto,
  })
  @ApiResponse({
    status: 409,
    description: 'Complaint can only be edited when status is PENDING',
  })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(UpdateComplaintResDto, 'Complaint updated successfully')
  async update(
    @Param('id') id: number,
    @Body() dto: UpdateComplaintDto,
  ): Promise<UpdateComplaintResDto> {
    return this.complaintService.update(id, dto);
  }

  @Patch(':id/open')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Open complaint (change status from PENDING to OPEN)',
  })
  @ApiParam({ name: 'id', description: 'Complaint ID ', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Complaint opened successfully',
    type: OpenComplaintResDto,
  })
  @ApiResponse({
    status: 409,
    description: 'Only PENDING complaints can be opened',
  })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(OpenComplaintResDto, 'Complaint opened successfully')
  async openComplaint(@Param('id') id: number): Promise<OpenComplaintResDto> {
    return this.complaintService.openComplaint(id);
  }

  @Patch(':id/close')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Close complaint' })
  @ApiParam({ name: 'id', description: 'Complaint ID ', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Complaint closed successfully',
    type: CloseComplaintResDto,
  })
  @ApiResponse({ status: 409, description: 'Complaint is already closed' })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(CloseComplaintResDto, 'Complaint closed successfully')
  async closeComplaint(
    @Param('id') id: number,
    @Body() dto: CloseComplaintDto,
    @Req() req: AuthRequest,
  ): Promise<CloseComplaintResDto> {
    return this.complaintService.closeComplaint(id, dto, req);
  }

  @Patch(':id/reopen')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Reopen complaint (change status from CLOSE to OPEN)',
  })
  @ApiParam({ name: 'id', description: 'Complaint ID ', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Complaint reopened successfully',
    type: ReopenComplaintResDto,
  })
  @ApiResponse({
    status: 409,
    description: 'Only CLOSED complaints can be reopened',
  })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(ReopenComplaintResDto, 'Complaint reopened successfully')
  async reopenComplaint(
    @Param('id') id: number,
  ): Promise<ReopenComplaintResDto> {
    return this.complaintService.reopenComplaint(id);
  }

  @Delete()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete single or multiple complaints' })
  @ApiResponse({ status: 200, description: 'Complaints deleted successfully' })
  @ApiResponse({
    status: 404,
    description: 'No complaints found with the provided IDs',
  })
  @ApiResponse({
    status: 409,
    description: 'Only PENDING complaints can be deleted',
  })
  @Response(EmptyResDto, 'Complaints deleted successfully')
  async remove(@Body() dto: DeleteComplaintDto) {
    return this.complaintService.remove(dto);
  }

  // ==================== ACTION LOG ENDPOINTS ====================

  @Post(':id/action-log')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add action log to a complaint' })
  @ApiParam({ name: 'id', description: 'Complaint ID ', type: Number })
  @ApiResponse({
    status: 201,
    description: 'Action log added successfully',
    type: AddActionLogResDto,
  })
  @ApiResponse({
    status: 409,
    description: 'Cannot add action log (status validation failed)',
  })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(AddActionLogResDto, 'Action log added successfully')
  async addActionLog(
    @Param('id') id: number,
    @Body() dto: CreateActionLogDto,
  ): Promise<AddActionLogResDto> {
    return this.complaintService.addActionLog(id, dto);
  }

  @Get(':id/action-log')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Get all action logs for a complaint (ordered by creation date, ascending)',
  })
  @ApiParam({ name: 'id', description: 'Complaint ID ', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Action logs fetched successfully',
    type: GetActionLogsResDto,
  })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(GetActionLogsResDto, 'Action logs fetched successfully')
  async getActionLogs(@Param('id') id: number): Promise<GetActionLogsResDto[]> {
    return this.complaintService.getActionLogs(id);
  }

  @Get('dealers/dropdown')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Get all dealers (code and name) associated with this manufacturer',
  })
  @ApiResponse({
    status: 200,
    description: 'Dealers fetched successfully',
    type: DealerDropdownResDto,
  })
  @Response(DealerDropdownResDto, 'Dealers fetched successfully')
  @ApiResponse({ status: 404, description: 'Manufacturer not found' })
  async getDealerDropdown(
    @Req() req: AuthRequest,
  ): Promise<DealerDropdownResDto[]> {
    return this.complaintService.getDealerDropdown(String(req.user.id));
  }
}
