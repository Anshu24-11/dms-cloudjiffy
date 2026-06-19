import { Injectable } from '@nestjs/common';
import { ManufacturerRepository } from '@shareable/database/repository';
import { SubscriptionRepository } from '@shareable/database/repository';
import { DealerRepository } from '@shareable/database/repository';
import { FilterListResponseDto } from './dto/filter-lists.dto';

@Injectable()
export class FilterListsService {
  constructor(
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly dealerRepository: DealerRepository,
  ) {}

  async getFilterLists(): Promise<FilterListResponseDto> {
    try {
      const [manufacturers, subscriptions, dealers] = await Promise.all([
        this.getManufacturerList(),
        this.getSubscriptionList(),
        this.getDealerList(),
      ]);

      return {
        manufacturers,
        subscriptions,
        dealers,
      };
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  private async getManufacturerList(): Promise<string[]> {
    const result = await this.manufacturerRepository
      .createQueryBuilder('manufacturer')
      .select('manufacturer.createdBy', 'createdBy')
      .andWhere('manufacturer.createdBy IS NOT NULL')
      .groupBy('manufacturer.createdBy')
      .getRawMany();

    return result.map((r) => r.createdBy);
  }

  private async getSubscriptionList(): Promise<string[]> {
    const result = await this.subscriptionRepository
      .createQueryBuilder('subscription')
      .select('subscription.createdBy', 'createdBy')
      .andWhere('subscription.createdBy IS NOT NULL')
      .groupBy('subscription.createdBy')
      .getRawMany();

    return result.map((r) => r.createdBy);
  }

  private async getDealerList(): Promise<string[]> {
    const result = await this.dealerRepository
      .createQueryBuilder('dealer')
      .select('dealer.createdBy', 'createdBy')
      .andWhere('dealer.createdBy IS NOT NULL')
      .groupBy('dealer.createdBy')
      .getRawMany();

    return result.map((r) => r.createdBy);
  }
}
