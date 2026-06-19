import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import {
  CloseComplaintDto,
  ComplaintQueryDto,
  CreateActionLogDto,
  CreateComplaintDto,
  DeleteComplaintDto,
  UpdateComplaintDto,
} from './dto/req';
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

import {
  ComplaintActionLogRepository,
  ComplaintRepository,
  DealerRepository,
  ManufacturerRepository,
} from '@shareable/database/repository';
import { ComplaintStatusEnum } from '@shareable/enum';
import { Logger } from '@shareable/logger';
import { AuthRequest } from '@shareable/interface';
import { ComplaintEntity } from '@shareable/database/entities';
import { In } from 'typeorm';
import { WhatsAppService } from '@shareable/modules/whatsapp/whatsapp.service';

@Injectable()
export class ComplaintService {
  constructor(
    private readonly complaintRepository: ComplaintRepository,
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly dealerRepository: DealerRepository,
    private readonly complaintActionLogRepository: ComplaintActionLogRepository,
    private readonly whatsappService: WhatsAppService,
  ) {}

  private isValidDate(dateString?: string, label?: string): undefined | Date {
    if (!dateString) {
      return undefined;
    }

    const [year, month, day] = dateString.split('-').map(Number);

    const date = new Date(year, month - 1, day);
    date.setHours(0, 0, 0, 0);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      throw new UnprocessableEntityException(
        `Invalid ${label} date. Date should be in YYYY-MM-DD format`,
      );
    }

    // Prevent future dates
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date > today) {
      throw new UnprocessableEntityException(
        `Invalid ${label} date. Date cannot be a future date`,
      );
    }

    return date;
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
          logContext: 'DealerCreateComplaint.sendToDealer',
        },
        {
          entity: data?.manufacturer,
          logContext: 'DealerCreateComplaint.sendToManufacturer',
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
        'dealer.complaint.sendComplaintStatusNotifications',
      );
    }
  }

  async createComplaint(
    req: AuthRequest,
    dto: CreateComplaintDto,
  ): Promise<CreateComplaintResDto> {
    try {
      const { id: dealerCode, name: dealerName } = req.user;
      const dealerCodeString = dealerCode.toString();

      // Fetch manufacturer from database to ensure data consistency
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode: dto.manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      // Validate dealer exists
      const dealer = await this.dealerRepository.findOne({
        where: { dealerCode: dealerCodeString },
      });

      if (!dealer) {
        throw new NotFoundException('Dealer not found');
      }

      // Generate complaint number using dealer code
      const complaintNumber =
        await this.generateComplaintNumber(dealerCodeString);

      const complaintDate = this.isValidDate(
        dto.complaintDate,
        'complaintDate',
      );

      const invoiceDate = this.isValidDate(dto.invoiceDate, 'invoiceDate');

      const complaint = this.complaintRepository.create({
        manufacturerCode: dto.manufacturerCode,
        complaintNumber,
        complaintDate,
        complaintTime: dto.complaintTime,
        complaintType: dto.complaintType,
        complaintDescription: dto.complaintDescription,
        concernPersonName: dto.concernPersonName,
        contactNumber: dto.contactNumber,
        referenceInvoiceNo: dto.referenceInvoiceNo,
        invoiceDate,
        dealerCode: dealerCodeString,
        complaintBy: dto.complaintBy,
        status: ComplaintStatusEnum.PENDING,
        createdBy: dealerName,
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

  async findAllComplaint(
    req: AuthRequest,
    query: ComplaintQueryDto,
  ): Promise<ListComplaintResDto> {
    try {
      const { id: dealerCode } = req.user;
      const { manufacturerCode, search, page, limit } = query;

      const pageNum = page ? page : 1;
      const limitNum = limit ? limit : 10;
      // Fetch manufacturer from database to ensure data consistency
      const manufacturer = await this.manufacturerRepository.findOne({
        where: { manufacturerCode },
      });

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      const queryBuilder = this.complaintRepository
        .createQueryBuilder('complaint')
        .leftJoin(
          'complaint.dealer',
          'dealer',
          'complaint.dealerCode = dealer.dealerCode',
        )
        .orderBy('complaint.createdAt', 'DESC');

      queryBuilder.where(
        'complaint.manufacturerCode = :manufacturerCode AND complaint.dealerCode = :dealerCode',
        {
          manufacturerCode,
          dealerCode: dealerCode,
        },
      );

      if (search) {
        queryBuilder.andWhere(
          '(LOWER(complaint.complaintNumber) LIKE LOWER(:search) OR LOWER(dealer.dealerName) LIKE LOWER(:search))',
          { search: `%${search}%` },
        );
      }

      queryBuilder.offset((pageNum - 1) * limitNum).limit(Number(limitNum));

      const [data, total] = await queryBuilder.getManyAndCount();

      return {
        isError: false,
        message: 'Complaint list fetched successfully',
        data,
        meta: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      };
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }

  async updateComplaint(
    id: number,
    dto: UpdateComplaintDto,
  ): Promise<UpdatedListDto> {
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

      // Extract & validate date strings from DTO (isValidDate expects strings)
      const {
        complaintDate: complaintDateStr,
        invoiceDate: invoiceDateStr,
        ...restDto
      } = dto;
      const complaintDate = this.isValidDate(complaintDateStr, 'complaintDate');
      const invoiceDate = this.isValidDate(invoiceDateStr, 'invoiceDate');

      // Build changes from non-date fields only, then merge in the validated Date objects
      const changes = this.toDefinedFields(
        restDto,
      ) as unknown as Partial<ComplaintEntity>;
      if (complaintDate !== undefined) changes.complaintDate = complaintDate;
      if (invoiceDate !== undefined) changes.invoiceDate = invoiceDate;

      if (!Object.keys(changes).length) {
        return complaint as unknown as UpdatedListDto;
      }

      await this.complaintRepository.update(id, changes);
      return { ...complaint, ...changes } as unknown as UpdatedListDto;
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
    dealerName: string,
  ): Promise<CloseComplaintResDto> {
    try {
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
        closingBy: dealerName,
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
        followUpDate: dto.followUpDate
          ? this.isValidDate(dto.followUpDate)
          : undefined,
        followUpBy: dto.followUpBy,
        contactPerson: dto.contactPerson,
        description: dto.description,
        isVisited: dto.isVisited,
        visitedDate: dto.visitedDate
          ? this.isValidDate(dto.visitedDate)
          : undefined,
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
}
