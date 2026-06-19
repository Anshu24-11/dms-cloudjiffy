import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  ComplaintRepository,
  DealerOrderRepository,
  DealerRepository,
  ManufacturerRepository,
  SyncStatusRepository,
} from '@shareable/database/repository';
import { ComplaintStatusEnum, DealerOrderStatusEnum } from '@shareable/enum';
import { DashboardStatsResDto } from './dto/res';

@Injectable()
export class DashboardService {
  constructor(
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly dealerOrderRepository: DealerOrderRepository,
    private readonly complaintRepository: ComplaintRepository,
    private readonly dealerRepository: DealerRepository,
    private readonly syncStatusRepository: SyncStatusRepository,
  ) {}

  async getDashboardStats(
    manufacturerCode: string,
  ): Promise<DashboardStatsResDto> {
    try {
      const [orderResult, totalPendingComplaints, manufacturer, syncResult] =
        await Promise.all([
          this.dealerOrderRepository
            .createQueryBuilder('orders')
            .select('COUNT(*)', 'totalPendingOrders')
            .addSelect(
              'COALESCE(SUM(orders.itemQuantity), 0)',
              'totalPendingQuantity',
            )
            .where('orders.manufacturerCode = :manufacturerCode', {
              manufacturerCode,
            })
            .andWhere('orders.orderStatus = :status', {
              status: DealerOrderStatusEnum.PENDING,
            })
            .getRawOne(),
          this.complaintRepository.count({
            where: {
              manufacturerCode,
              status: ComplaintStatusEnum.PENDING,
            },
          }),
          this.manufacturerRepository.findOne({
            where: { manufacturerCode },
            select: ['manufacturerCode', 'dealerCodes'],
          }),
          this.syncStatusRepository
            .createQueryBuilder('sync')
            .select('MAX(sync.lastSyncAt)', 'lastSyncAt')
            .where('sync.manufacturerCode = :manufacturerCode', {
              manufacturerCode,
            })
            .getRawOne(),
        ]);

      if (!manufacturer) {
        throw new NotFoundException('Manufacturer not found');
      }

      const dealerCodes = manufacturer.dealerCodes || [];
      let activeDealers = 0;
      let inactiveDealers = 0;

      if (dealerCodes.length > 0) {
        const dealerStats = await this.dealerRepository
          .createQueryBuilder('dealer')
          .select(
            'SUM(CASE WHEN dealer.isActive = true THEN 1 ELSE 0 END)',
            'active',
          )
          .addSelect(
            'SUM(CASE WHEN dealer.isActive = false THEN 1 ELSE 0 END)',
            'inactive',
          )
          .where('dealer.dealerCode IN (:...dealerCodes)', { dealerCodes })
          .getRawOne();

        activeDealers = Number(dealerStats?.active ?? 0);
        inactiveDealers = Number(dealerStats?.inactive ?? 0);
      }

      const lastSyncAt: Date | null = syncResult?.lastSyncAt
        ? new Date(syncResult.lastSyncAt as string | Date)
        : null;

      return {
        orders: {
          totalPendingOrders: Number(orderResult.totalPendingOrders),
          totalPendingQuantity: Number(orderResult.totalPendingQuantity),
        },
        complaints: {
          totalPendingComplaints,
        },
        dealers: {
          active: activeDealers,
          inactive: inactiveDealers,
        },
        lastSyncAt,
      };
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }
}
