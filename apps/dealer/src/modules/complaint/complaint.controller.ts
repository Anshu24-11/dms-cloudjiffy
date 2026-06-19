import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Query,
  HttpCode,
  HttpStatus,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ComplaintService } from './complaint.service';
import {
  CloseComplaintDto,
  ComplaintQueryDto,
  CreateActionLogDto,
  CreateComplaintDto,
  DeleteComplaintDto,
  UpdateComplaintDto,
} from './dto/req';
import { Response } from '@shareable/response.interceptor';
import {
  AddActionLogResDto,
  CloseComplaintResDto,
  CreateComplaintResDto,
  ListComplaintResDto,
  GetActionLogsResDto,
  OpenComplaintResDto,
  ReopenComplaintResDto,
  UpdatedListDto,
} from './dto/res';
import { JwtGuard } from '@shareable/auth';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthRequest } from '@shareable/interface';
import { EmptyResDto } from '@shareable/dto';

@ApiTags('Complaint Management')
@UseGuards(JwtGuard)
@ApiBearerAuth()
@Controller('complaint')
export class ComplaintController {
  constructor(private readonly complaintService: ComplaintService) {}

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
    return this.complaintService.createComplaint(req, dto);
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
  async findAllComplaint(
    @Req() req: AuthRequest,
    @Query() query: ComplaintQueryDto,
  ): Promise<ListComplaintResDto> {
    return this.complaintService.findAllComplaint(req, query);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update complaint (only when status is PENDING)' })
  @ApiParam({ name: 'id', description: 'Complaint ID ', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Complaint updated successfully',
    type: UpdatedListDto,
  })
  @ApiResponse({
    status: 409,
    description: 'Complaint can only be edited when status is PENDING',
  })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(UpdatedListDto, 'Complaint updated successfully')
  async updateComplaint(
    @Param('id') id: number,
    @Body() dto: UpdateComplaintDto,
  ): Promise<UpdatedListDto> {
    return this.complaintService.updateComplaint(id, dto);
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
    const { name: dealerName } = req.user;
    return this.complaintService.closeComplaint(id, dto, dealerName);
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
    type: [GetActionLogsResDto],
  })
  @ApiResponse({ status: 404, description: 'Complaint not found' })
  @Response(GetActionLogsResDto, 'Action logs fetched successfully')
  async getActionLogs(@Param('id') id: number): Promise<GetActionLogsResDto[]> {
    return this.complaintService.getActionLogs(id);
  }
}
