import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
import * as path from 'path';
import { configuration } from '@shareable/configuration/configuration';

const config = configuration();
export default new DataSource({
  type: config.database.type,
  // url: process.env.DATABASE_URL,
  host: config.database.host,
  port: config.database.port,
  username: config.database.username,
  password: config.database.password,
  database: config.database.database,
  synchronize: config.database.synchronize,
  dropSchema: false,
  cache: false,
  keepConnectionAlive: true,
  logging: config.database.logging,
  entities: [
    path.join(__dirname, '/../../../shareable/src/**/*.entity{.ts,.js}'),
  ],
  migrations: [
    path.join(
      __dirname,
      '/../../../shareable/src/database/migrations/**/*{.ts,.js}',
    ),
  ],
  cli: {
    entitiesDir: 'libs',
    migrationsDir: 'libs/shareable/src/database/migrations',
  },
} as DataSourceOptions);
