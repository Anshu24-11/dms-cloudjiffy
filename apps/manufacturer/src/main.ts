import { NestFactory } from '@nestjs/core';
import { ManufacturerModule } from '../src/modules/manufacturer.module';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { Logger } from '@nestjs/common';
import { FileLogger } from '@shareable/modules/logger/fileLogger';
import {
  cors,
  exceptionFilterPipe,
  helmet,
  swagger,
  validationPipe,
} from '@shareable/utility';
import { LoggingInterceptor } from '@shareable/Interceptor/loggingInterceptor';

async function bootstrap() {
  const app =
    await NestFactory.create<NestExpressApplication>(ManufacturerModule);
  const config: ConfigService = app.get(ConfigService);
  const appName = config.get('name');
  const logger: FileLogger = app.get(FileLogger);

  cors(app);
  helmet(app);
  validationPipe(app);
  exceptionFilterPipe(app);
  app.useGlobalInterceptors(new LoggingInterceptor(logger));
  swagger({
    app,
    title: `${appName} Manufacturer Apis`,
    description: `this swagger will contain all the Manufacturer ${config.get('name')} apis`,
    version: '0.1',
    path: 'docs',
    mode: config.getOrThrow('mode'),
    servers: Object.values(
      config.getOrThrow('apps.manufacturer.swagger.servers'),
    ),
    credentials: {
      [config.getOrThrow('apps.manufacturer.swagger.username')]:
        config.getOrThrow('apps.manufacturer.swagger.password'),
    },
  });

  await app.listen(config.get('apps.manufacturer.port') as number, () => {
    console.log(
      `${config.get('name')} Manufacturer server is running on port ${config.get('apps.manufacturer.port')}`,
    );
  });
  return app;
}
bootstrap()
  .then(async (app: NestExpressApplication) => {
    const logger: Logger = new Logger('Main');
    const config: ConfigService = app.get(ConfigService);
    logger.log(
      `${config.get('name')} Manufacturer Apis running on ` +
        (await app.getUrl()),
      'Main.ts',
    );
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
