import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import {
  ComplaintRepository,
  DealerRepository,
  ComplaintActionLogRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { ComplaintEntity } from '@shareable/database/entities';
import { ComplaintStatusEnum } from '@shareable/enum';
import { In } from 'typeorm';
import {
  CreateComplaintDto,
  UpdateComplaintDto,
  ListComplaintDto,
  DeleteComplaintDto,
  CreateActionLogDto,
  CloseComplaintDto,
} from './dto/req';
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
  ComplaintListItemDto,
} from './dto/res';
import { AuthRequest } from '@shareable/interface';
import { WhatsAppService } from '@shareable/modules/whatsapp/whatsapp.service';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ComplaintService {
  constructor(
    private readonly complaintRepository: ComplaintRepository,
    private readonly dealerRepository: DealerRepository,
    private readonly complaintActionLogRepository: ComplaintActionLogRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly whatsappService: WhatsAppService,
  ) {}

  /**
   * Generate complaint number based on dealer code
   * Format: {dealerCode}/{counter}
   * Example: TK0001/1, TK0001/2, TK0001/3, etc.
   *
   * Each dealer code has its own counter that restarts from 1
   */
  private async generateComplaintNumber(dealerCode: string): Promise<string> {
    // Find the last complaint for this specific dealer
    const lastComplaint = await this.complaintRepository
      .createQueryBuilder('complaint')
      .select(['complaint.complaintNumber'])
      .where('complaint.dealerCode = :dealerCode', { dealerCode })
      .orderBy('complaint.createdAt', 'DESC')
      .limit(1)
      .getOne();

    let counter = 1;
    if (lastComplaint) {
      const lastCode = lastComplaint.complaintNumber;
      // Extract the counter after the '/'
      const parts = lastCode.split('/');
      if (parts.length === 2) {
        const lastCounter = parseInt(parts[1], 10);
        if (!isNaN(lastCounter)) {
          counter = lastCounter + 1;
        }
      }
    }

    return `${dealerCode}/${counter}`;
  }

  toDefinedFields<T extends object>(
    source: T,
    dateFields: (keyof T)[] = [],
  ): Partial<T> {
    return Object.entries(source).reduce((acc, [key, value]) => {
      if (value === undefined) return acc;

      acc[key as keyof T] = dateFields.includes(key as keyof T)
        ? (new Date(value as string) as T[keyof T])
        : value;

      return acc;
    }, {} as Partial<T>);
  }

  private isValidDate(dateString?: string, forDate?: string): undefined | Date {
    if (!dateString) {
      return undefined;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      throw new UnprocessableEntityException(
        `Invalid ${forDate} date format. Format: YYYY-MM-DD`,
      );
    }

    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    // Normalize
    date.setHours(0, 0, 0, 0);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      throw new UnprocessableEntityException(
        `Invalid ${forDate} date. Date should be in YYYY-MM-DD format`,
      );
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date > today) {
      throw new UnprocessableEntityException(
        `Invalid ${forDate} date. Date cannot be a future date`,
      );
    }
    return date;
  }

  // Add this method to your class
  private async sendComplaintStatusNotifications(
    complaintId: number,
    complaint: {
      complaintNumber: string;
      status: string;
    },
  ): Promise<void> {
    try {
      const now = new Date();
      const formattedDate = [
        String(now.getDate()).padStart(2, '0'),
        String(now.getMonth() + 1).padStart(2, '0'),
        now.getFullYear(),
      ].join('-');

      const data = await this.complaintRepository
        .createQueryBuilder('complaint')
        .where('complaint.id = :id', { id: complaintId })
        .leftJoinAndSelect(
          'complaint.manufacturer',
          'manufacturer',
          'manufacturer.manufacturerCode = complaint.manufacturerCode',
        )
        .leftJoinAndSelect(
          'complaint.dealer',
          'dealer',
          'dealer.dealerCode = complaint.dealerCode',
        )
        .getOne();

      const notificationPayload = {
        complaintNumber: complaint.complaintNumber,
        dealerName: data?.dealer?.dealerName || ' ',
        complaintStatus: complaint.status,
        updatedDate: formattedDate,
        manufacturerName: data?.manufacturer?.manufacturerName || ' ',
      };

      const targets = [
        {
          entity: data?.dealer,
          logContext: 'ManufacturerCreateComplaint.sendToDealer',
        },
        {
          entity: data?.manufacturer,
          logContext: 'ManufacturerCreateComplaint.sendToManufacturer',
        },
      ];

      for (const target of targets) {
        if (target.entity && target.entity?.whatsappNumber?.trim()) {
          this.whatsappService
            .sendComplaintStatusUpdatedNotification(
              target.entity.whatsappNumber,
              {
                ...notificationPayload,
                contactPerson: target.entity.contactPerson || ' ',
              },
            )
            .catch((error) => {
              Logger.error(
                `Error sending complaint message to ${target.entity === data?.dealer ? data?.dealer?.dealerCode : data?.manufacturer?.manufacturerCode}: ${error.message}`,
                error.response?.data?.error?.message || error.stack,
                target.logContext,
              );
            });
        }
      }
    } catch (error) {
      Logger.error(
        `Failed to send complaint status notifications: ${error.message}`,
        error.response?.data?.error?.message || error.stack,
        'manufacturer.complaint.sendComplaintStatusNotifications',
      );
    }
  }

  async createComplaint(
    dto: CreateComplaintDto,
    req: AuthRequest,
  ): Promise<CreateComplaintResDto> {
    try {
      const manufacturerCode = req.user.id.toString();
      const manufacturerName = req.user.name;

      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      // Validate dealer exists
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: dto.dealerCode },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      // Generate complaint number using dealer code
      const complaintNumber = await this.generateComplaintNumber(
        dto.dealerCode,
      );

      const complaint = this.complaintRepository.create({
        manufacturerCode,
        complaintNumber,
        complaintDate: this.isValidDate(dto.complaintDate, 'Complaint Date'),
        complaintTime: dto.complaintTime,
        complaintType: dto.complaintType,
        complaintDescription: dto.complaintDescription,
        concernPersonName: dto.concernPersonName,
        contactNumber: dto.contactNumber,
        referenceInvoiceNo: dto.referenceInvoiceNo,
        invoiceDate: dto.invoiceDate ? new Date(dto.invoiceDate) : undefined,
        dealerCode: dto.dealerCode,
        complaintBy: dto.complaintBy,
        status: ComplaintStatusEnum.PENDING,
        createdBy: manufacturerName,
      });

      const savedComplaint = await this.complaintRepository.save(complaint);

      // Send DMS complaint created message to dealer
      const dt = complaint.complaintDate;
      const formattedDate = `${String(dt.getDate()).padStart(2, '0')}-${String(
        dt.getMonth() + 1,
      ).padStart(2, '0')}-${dt.getFullYear()}`;

      const notificationPayload = {
        complaintNumber,
        dealerName: dealer.dealerName,
        complaintDate: formattedDate,
        manufacturerName: manufacturer.manufacturerName,
      };

      const targets = [
        { entity: dealer, logContext: 'DealerCreateComplaint' },
        {
          entity: manufacturer,
          logContext: 'DealerCreateComplaint.sendToManufacturer',
        },
      ];

      for (const target of targets) {
        if (target.entity && target.entity.whatsappNumber) {
          this.whatsappService
            .sendDmsComplaintCreated(target.entity.whatsappNumber, {
              ...notificationPayload,
              contactPerson: target.entity.contactPerson,
            })
            .catch((error) => {
              Logger.error(
                `Error sending complaint message to ${target.entity === dealer ? dealer.dealerCode : manufacturer.manufacturerCode}: ${error?.response?.data?.error?.message || error?.message}`,
                error?.response?.data?.error?.message || error?.stack,
                target.logContext,
              );
            });
        }
      }

      return savedComplaint;
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  async findAll(
    query: ListComplaintDto,
    manufacturerCode: string,
  ): Promise<ListComplaintResDto> {
    try {
      const { search, page = 1, limit = 10 } = query;

      const queryBuilder = this.complaintRepository
        .createQueryBuilder('complaint')
        .orderBy('complaint.createdAt', 'DESC');

      queryBuilder.where('complaint.manufacturerCode = :manufacturerCode', {
        manufacturerCode,
      });

      queryBuilder.leftJoinAndSelect('complaint.dealer', 'dealer');

      if (search) {
        queryBuilder.andWhere(
          '(LOWER(complaint.complaintNumber) LIKE LOWER(:search) OR LOWER(dealer.dealerName) LIKE LOWER(:search) OR LOWER(complaint.contactNumber) LIKE LOWER(:search) OR LOWER(complaint.concernPersonName) LIKE LOWER(:search) OR LOWER(complaint.referenceInvoiceNo) LIKE LOWER(:search) OR LOWER(complaint.invoiceDate) LIKE LOWER(:search))',
          { search: `%${search}%` },
        );
      }

      queryBuilder.skip((page - 1) * limit).take(limit);

      const [data, total] = await queryBuilder.getManyAndCount();
      const mappedData = data.map((item) => {
        return {
          ...item,
          dealerName: item?.dealer.dealerName,
        };
      });

      return {
        isError: false,
        message: 'Complaint list fetched successfully',
        data: plainToInstance(ComplaintListItemDto, mappedData, {
          excludeExtraneousValues: true,
        }),
        meta: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  /**
   * Get single complaint by ID
   */
  async findOne(id: number): Promise<GetComplaintResDto> {
    try {
      const complaint = await this.complaintRepository.findOne({
        where: { id },
        relations: ['dealer'],
      });

      if (!complaint) {
        throw new NotFoundException('Complaint not found');
      }

      return {
        ...complaint,
        dealerName: complaint?.dealer?.dealerName,
      };
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  /**
   * Update complaint - only allowed when status is PENDING
   */
  async update(
    id: number,
    dto: UpdateComplaintDto,
  ): Promise<UpdateComplaintResDto> {
    try {
      const complaint = await this.complaintRepository.findOne({
        where: { id },
      });

      if (!complaint) {
        throw new NotFoundException('Complaint not found');
      }

      // Only allow edit when status is PENDING
      if (complaint.status !== ComplaintStatusEnum.PENDING) {
        throw new ConflictException(
          'Complaint can only be edited when status is PENDING',
        );
      }

      // Validate dealer if provided
      if (dto.dealerCode) {
        const dealer = await this.dealerRepository.findOne({
          where: { dealerCode: dto.dealerCode },
        });
        if (!dealer) {
          throw new NotFoundException('Dealer not found');
        }
      }

      // Update only provided fields
      const changes = this.toDefinedFields(dto, [
        'complaintDate',
        'invoiceDate',
      ]) as unknown as Partial<ComplaintEntity>;
      if (!Object.keys(changes).length) {
        return complaint as unknown as UpdateComplaintResDto;
      }

      await this.complaintRepository.update(id, changes);
      return { ...complaint, ...changes } as unknown as UpdateComplaintResDto;
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  /**
   * Open complaint - changes status from PENDING to OPEN
   */
  async openComplaint(id: number): Promise<OpenComplaintResDto> {
    try {
      const complaint = await this.complaintRepository.findOne({
        where: { id },
      });

      if (!complaint) {
        throw new NotFoundException('Complaint not found');
      }

      if (complaint.status !== ComplaintStatusEnum.PENDING) {
        throw new ConflictException('Only PENDING complaints can be opened');
      }

      complaint.status = ComplaintStatusEnum.OPEN;
      complaint.updatedAt = new Date();

      // Send complaint status updated notification to dealer and Manufacturer
      await this.sendComplaintStatusNotifications(id, {
        complaintNumber: complaint.complaintNumber,
        status: ComplaintStatusEnum.OPEN,
      });

      return await this.complaintRepository.save(complaint);
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  /**
   * Close complaint - changes status to CLOSE
   */
  async closeComplaint(
    id: number,
    dto: CloseComplaintDto,
    req: AuthRequest,
  ): Promise<CloseComplaintResDto> {
    try {
      const manufacturerName = req.user.name;

      const complaint = await this.complaintRepository.findOne({
        where: { id },
      });

      if (!complaint) {
        throw new NotFoundException('Complaint not found');
      }

      if (complaint.status === ComplaintStatusEnum.CLOSE) {
        throw new ConflictException('Complaint is already closed');
      }

      // Update complaint status to CLOSE
      complaint.status = ComplaintStatusEnum.CLOSE;
      complaint.updatedAt = new Date();

      const actionLog = this.complaintActionLogRepository.create({
        complaintId: complaint.id,
        isClosingEntry: true,
        closingRemark: dto.closingRemark,
        closingDate: new Date(),
        closingBy: manufacturerName,
      });

      await this.complaintActionLogRepository.save(actionLog);

      // Send complaint status updated notification to dealer and Manufacturer
      await this.sendComplaintStatusNotifications(id, {
        complaintNumber: complaint.complaintNumber,
        status: ComplaintStatusEnum.CLOSE,
      });

      return await this.complaintRepository.save(complaint);
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  /**
   * Reopen complaint - changes status from CLOSE to OPEN
   */
  async reopenComplaint(id: number): Promise<ReopenComplaintResDto> {
    try {
      const complaint = await this.complaintRepository.findOne({
        where: { id },
      });

      if (!complaint) {
        throw new NotFoundException('Complaint not found');
      }

      if (complaint.status !== ComplaintStatusEnum.CLOSE) {
        throw new ConflictException('Only CLOSED complaints can be reopened');
      }

      await this.complaintActionLogRepository.delete({
        complaintId: complaint.id,
        isClosingEntry: true,
      });

      complaint.status = ComplaintStatusEnum.OPEN;
      complaint.updatedAt = new Date();

      // Send complaint status updated notification to dealer and Manufacturer
      await this.sendComplaintStatusNotifications(id, {
        complaintNumber: complaint.complaintNumber,
        status: 'reopen',
      });

      return await this.complaintRepository.save(complaint);
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  /**
   * Delete single or multiple complaints
   */
  async remove(dto: DeleteComplaintDto) {
    try {
      const complaints = await this.complaintRepository.find({
        where: {
          id: In(dto.ids),
        },
      });

      if (complaints.length !== dto.ids.length) {
        const foundIds = new Set(complaints.map((c) => c.id));
        const notFoundIds = dto.ids.filter((id) => !foundIds.has(id));
        throw new NotFoundException(
          'Complaints with the following IDs were not found: ' +
            notFoundIds.join(', '),
        );
      }

      // Validate that only PENDING complaints are being deleted
      // Complaints with OPEN or CLOSE status (or those with action logs) cannot be deleted
      for (const complaint of complaints) {
        if (complaint.status !== ComplaintStatusEnum.PENDING) {
          throw new ConflictException(
            `Complaint ${complaint.complaintNumber} cannot be deleted because it is in ${complaint.status} status. Only PENDING complaints can be deleted.`,
          );
        }
      }

      const actionLogs = await this.complaintActionLogRepository.find({
        where: {
          complaintId: In(dto.ids),
        },
      });

      if (actionLogs.length > 0) {
        throw new ConflictException(
          'Cannot delete complaints that have action logs',
        );
      }

      await this.complaintRepository.delete(complaints.map((c) => c.id));
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  // ==================== ACTION LOG ENDPOINTS ====================

  /**
   * Add action log to a complaint
   * Only allowed when complaint status is OPEN or REOPEN
   */
  async addActionLog(
    complaintId: number,
    dto: CreateActionLogDto,
  ): Promise<AddActionLogResDto> {
    try {
      // Validate complaint exists and belongs to manufacturer
      const complaint = await this.complaintRepository.findOne({
        where: { id: complaintId },
      });

      if (!complaint) {
        throw new NotFoundException('Complaint not found');
      }

      // Validate status - can only add action log when status is OPEN
      // (After complaint is OPENED or REOPENED, not when PENDING or CLOSE)
      if (complaint.status === ComplaintStatusEnum.CLOSE) {
        throw new ConflictException(
          'Cannot add action log to a closed complaint',
        );
      }

      if (complaint.status === ComplaintStatusEnum.PENDING) {
        throw new ConflictException(
          'Cannot add action log to a pending complaint. Please open the complaint first.',
        );
      }

      // Create action log entry
      const actionLog = this.complaintActionLogRepository.create({
        complaintId,
        followUpDate: dto.followUpDate ? new Date(dto.followUpDate) : undefined,
        followUpBy: dto.followUpBy,
        contactPerson: dto.contactPerson,
        description: dto.description,
        isVisited: dto.isVisited,
        visitedDate: dto.visitedDate ? new Date(dto.visitedDate) : undefined,
        visitDescription: dto.visitDescription,
        isClosingEntry: false, // Regular action log, not a closing entry
      });

      const savedActionLog =
        await this.complaintActionLogRepository.save(actionLog);

      //Whatsapp notification for information
      const now = new Date();
      const formattedDate = [
        String(now.getDate()).padStart(2, '0'),
        String(now.getMonth() + 1).padStart(2, '0'),
        now.getFullYear(),
      ].join('-');

      if (actionLog) {
        const [dealer, manufacturer] = await Promise.all([
          this.dealerRepository.findOne({
            where: { dealerCode: complaint.dealerCode },
          }),
          this.manufacturerRepository.findOne({
            where: { manufacturerCode: complaint.manufacturerCode },
          }),
        ]);
        const notificationPayload = {
          complaintNumber: complaint.complaintNumber,
          dealerName: dealer?.dealerName || ' ',
          complaintStatus: complaint.status,
          actionLogDescription: actionLog.description || ' ',
          actionDate: formattedDate,
          manufacturerName: manufacturer?.manufacturerName || ' ',
        };

        const targets = [
          {
            entity: dealer,
            logContext: 'DealerCreateComplaint.sendToDealer',
          },
          {
            entity: manufacturer,
            logContext: 'DealerCreateComplaint.sendToManufacturer',
          },
        ];

        for (const target of targets) {
          if (target.entity && target.entity?.whatsappNumber?.trim()) {
            this.whatsappService
              .sendComplaintActionUpdatedNotification(
                target.entity.whatsappNumber,
                {
                  ...notificationPayload,
                  contactPerson: target.entity?.contactPerson || ' ',
                },
              )
              .catch((error) => {
                Logger.error(
                  `Error sending notification to ${target.entity === dealer ? dealer?.dealerName : manufacturer?.manufacturerName}: ${error.message}`,
                  error.response.data.error.message || error.stack,
                  target.logContext,
                );
              });
          }
        }
      }

      return savedActionLog;
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  /**
   * Get all action logs for a complaint in ascending order
   */
  async getActionLogs(complaintId: number): Promise<GetActionLogsResDto[]> {
    try {
      // Validate complaint exists and belongs to manufacturer
      const complaint = await this.complaintRepository.findOne({
        where: { id: complaintId },
      });

      if (!complaint) {
        throw new NotFoundException('Complaint not found');
      }

      // Fetch all action logs for the complaint, ordered by createdAt ASC

      const queryBuilder = this.complaintActionLogRepository
        .createQueryBuilder('actionLog')
        .where('actionLog.complaintId = :complaintId', { complaintId })
        .orderBy('actionLog.createdAt', 'ASC');

      const actionLogs = await queryBuilder.getMany();

      return actionLogs;
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  /**
   * Get dropdown list of dealers for a manufacturer
   */
  async getDealerDropdown(
    manufacturerCode: string,
  ): Promise<DealerDropdownResDto[]> {
    try {
      // Fetch manufacturer and their associated dealer codes

      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode },
        select: ['dealerCodes'],
      });

      const dealers = await this.dealerRepository.find({
        where: {
          dealerCode: In(manufacturer?.dealerCodes || []),
        },
        select: ['dealerCode', 'dealerName'],
      });
      return dealers;
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }
}
