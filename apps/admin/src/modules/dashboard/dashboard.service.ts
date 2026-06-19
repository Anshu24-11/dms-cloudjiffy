import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  DealerRepository,
  ManufacturerRepository,
  SubscriptionRepository,
} from '@shareable/database/repository';
import { Between } from 'typeorm';
import {
  ListLatestSubscriptionReqDto,
  SubscriptionDateFilter,
} from './dto/req/list-latest-subscription.req.dto';

@Injectable()
export class DashboardService {
  constructor(
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly dealerRepository: DealerRepository,
  ) {}

  async getDashboardStats() {
    try {
      const now = new Date();

      // Today
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);

      // This week (Sunday → Saturday)
      const startOfWeek = new Date();
      startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
      startOfWeek.setHours(0, 0, 0, 0);

      // This month
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      // Manufacturer stat
      const manufacturerStats = await this.manufacturerRepository
        .createQueryBuilder('m')
        .select('COUNT(*)', 'total')
        .addSelect(
          'SUM(CASE WHEN m.isActive = true THEN 1 ELSE 0 END)',
          'active',
        )
        .getRawOne();

      // Dealer stats
      const dealerStats = await this.dealerRepository
        .createQueryBuilder('d')
        .select('COUNT(*)', 'total')
        .addSelect(
          'SUM(CASE WHEN d.isActive = true THEN 1 ELSE 0 END)',
          'active',
        )
        .getRawOne();

      // Subscription stats
      const subscriptionStats = await this.subscriptionRepository
        .createQueryBuilder('s')
        .select('COUNT(*)', 'total')
        .addSelect(
          'SUM(CASE WHEN s.isActive = true THEN 1 ELSE 0 END)',
          'active',
        )

        // Today
        .addSelect(
          'SUM(CASE WHEN s.createdAt BETWEEN :startOfToday AND :now THEN 1 ELSE 0 END)',
          'todayTotal',
        )
        .addSelect(
          'SUM(CASE WHEN s.isActive = true AND s.createdAt BETWEEN :startOfToday AND :now THEN 1 ELSE 0 END)',
          'todayActive',
        )

        // This week
        .addSelect(
          'SUM(CASE WHEN s.createdAt BETWEEN :startOfWeek AND :now THEN 1 ELSE 0 END)',
          'weekTotal',
        )
        .addSelect(
          'SUM(CASE WHEN s.isActive = true AND s.createdAt BETWEEN :startOfWeek AND :now THEN 1 ELSE 0 END)',
          'weekActive',
        )

        // This month
        .addSelect(
          'SUM(CASE WHEN s.createdAt BETWEEN :startOfMonth AND :now THEN 1 ELSE 0 END)',
          'monthTotal',
        )
        .addSelect(
          'SUM(CASE WHEN s.isActive = true AND s.createdAt BETWEEN :startOfMonth AND :now THEN 1 ELSE 0 END)',
          'monthActive',
        )

        .setParameters({
          startOfToday,
          startOfWeek,
          startOfMonth,
          now,
        })
        .getRawOne();

      return {
        manufacturers: {
          total: Number(manufacturerStats.total),
          active: Number(manufacturerStats.active),
          inactive:
            Number(manufacturerStats.total) - Number(manufacturerStats.active),
        },
        dealers: {
          total: Number(dealerStats.total),
          active: Number(dealerStats.active),
          inactive: Number(dealerStats.total) - Number(dealerStats.active),
        },
        subscriptions: {
          overall: {
            total: Number(subscriptionStats.total),
            active: Number(subscriptionStats.active),
            inactive:
              Number(subscriptionStats.total) -
              Number(subscriptionStats.active),
          },
          today: {
            total: Number(subscriptionStats.todayTotal),
            active: Number(subscriptionStats.todayActive),
            inactive:
              Number(subscriptionStats.todayTotal) -
              Number(subscriptionStats.todayActive),
          },
          thisWeek: {
            total: Number(subscriptionStats.weekTotal),
            active: Number(subscriptionStats.weekActive),
            inactive:
              Number(subscriptionStats.weekTotal) -
              Number(subscriptionStats.weekActive),
          },
          thisMonth: {
            total: Number(subscriptionStats.monthTotal),
            active: Number(subscriptionStats.monthActive),
            inactive:
              Number(subscriptionStats.monthTotal) -
              Number(subscriptionStats.monthActive),
          },
        },
      };
    } catch (error) {
      console.log('Dashboard stats error:', error);
      throw error;
    }
  }

  async getLatestSubscriptions(query: ListLatestSubscriptionReqDto) {
    try {
      const {
        filter = SubscriptionDateFilter.LAST_7_DAYS,
        startDate,
        endDate,
      } = query;

      const now = new Date();
      let start: Date;
      let end: Date = now;

      switch (filter) {
        case SubscriptionDateFilter.LAST_7_DAYS:
          start = new Date();
          start.setDate(start.getDate() - 7);
          start.setHours(0, 0, 0, 0);
          break;

        case SubscriptionDateFilter.LAST_30_DAYS:
          start = new Date();
          start.setDate(start.getDate() - 30);
          start.setHours(0, 0, 0, 0);
          break;

        case SubscriptionDateFilter.THIS_MONTH:
          start = new Date(now.getFullYear(), now.getMonth(), 1);
          start.setHours(0, 0, 0, 0);
          break;

        case SubscriptionDateFilter.LAST_MONTH:
          start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
          start.setHours(0, 0, 0, 0);
          end = new Date(now.getFullYear(), now.getMonth(), 0);
          end.setHours(23, 59, 59, 999);
          break;

        case SubscriptionDateFilter.CUSTOM:
          if (!startDate || !endDate) {
            throw new BadRequestException(
              'startDate and endDate are required for custom filter',
            );
          }
          start = new Date(startDate);
          start.setHours(0, 0, 0, 0);
          end = new Date(endDate);
          end.setHours(23, 59, 59, 999);
          break;

        default:
          start = new Date();
          start.setDate(start.getDate() - 7);
          start.setHours(0, 0, 0, 0);
      }

      const data = await this.subscriptionRepository.find({
        relations: { manufacturer: true },
        where: {
          createdAt: Between(start, end),
        },
        order: {
          createdAt: 'DESC',
        },
      });

      return data.map((sub) => ({
        subscriptionCode: sub.subscriptionCode,
        manufacturerCode: sub.manufacturerCode,
        manufacturerName: sub.manufacturer?.manufacturerName,
        invoiceDate: sub.invoiceDate,
        invoiceNumber: sub.invoiceNumber,
        allowedDealersNumber: sub.allowedDealersNumber,
        startDate: sub.startDate,
        endDate: sub.endDate,
        isActive: sub.isActive,
        createdBy: sub.createdBy,
        isVerified: sub.isVerified,
        createdAt: sub.createdAt,
      }));
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async getExpiringSubscriptions() {
    try {
      const now = new Date();

      const next7Days = new Date();
      next7Days.setDate(now.getDate() + 7);
      next7Days.setHours(23, 59, 59, 999);

      const data = await this.subscriptionRepository.find({
        relations: { manufacturer: true },
        where: {
          endDate: Between(now, next7Days),
        },
        order: {
          endDate: 'ASC',
        },
      });

      return data.map((sub) => ({
        subscriptionCode: sub.subscriptionCode,
        manufacturerCode: sub.manufacturerCode,
        manufacturerName: sub.manufacturer?.manufacturerName,
        createdBy: sub.createdBy,
        invoiceDate: sub.invoiceDate,
        invoiceNumber: sub.invoiceNumber,
        allowedDealersNumber: sub.allowedDealersNumber,
        startDate: sub.startDate,
        endDate: sub.endDate,
        isActive: sub.isActive,
        isVerified: sub.isVerified,
      }));
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async verifySubscription(subsCode: string) {
    try {
      const subscription = await this.subscriptionRepository.findOne({
        where: { subscriptionCode: subsCode },
      });

      if (!subscription) {
        throw new NotFoundException('Subscription not found');
      }

      subscription.isVerified = !subscription.isVerified;

      await this.subscriptionRepository.save(subscription);

      return;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async sendWhatsapp(subsCode: string) {
    try {
      const subscription = await this.subscriptionRepository.findOne({
        where: { subscriptionCode: subsCode },
      });

      console.log(
        'Preparing to send WhatsApp Message for subscription:',
        subscription,
      );
      // WhatsApp integration will be added later
      return;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async sendMail(subsCode: string) {
    try {
      const subscription = await this.subscriptionRepository.findOne({
        where: { subscriptionCode: subsCode },
      });

      console.log('Preparing to send email for subscription:', subscription);
      // Mail integration will be added later
      return;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
