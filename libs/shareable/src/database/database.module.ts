import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

const databaseFactory = (configService: ConfigService) => {
  return {
    ...configService.get('database'),
    autoLoadEntities: true,
  };
};

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: databaseFactory,
    }),
  ],
})
export class DatabaseModule {}
