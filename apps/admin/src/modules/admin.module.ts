import { Module } from '@nestjs/common';
import { ConfigurationModule } from '@shareable/configuration/configuration.module';
import { DatabaseModule } from '@shareable/database/database.module';
import { RepositoryModule } from '@shareable/database/repository.module';
import { Logger } from '@shareable/logger';
import { LoggerModule } from '@shareable/modules/logger/fileLogger.module';
import { FilterListsModule } from './filter-lists';
import { ManufacturerModule } from './manufacturer/manufacturer.module';
import { DealerModule } from './dealer/dealer.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { WhatsAppModule } from '@shareable/modules/whatsapp/whatsapp.module';

@Module({
  imports: [
    ConfigurationModule,
    DatabaseModule,
    RepositoryModule,
    LoggerModule,
    WhatsAppModule,
    FilterListsModule,
    ManufacturerModule,
    DealerModule,
    SubscriptionModule,
    DashboardModule,
  ],
  controllers: [],
  providers: [Logger],
})
export class AdminModule {}
