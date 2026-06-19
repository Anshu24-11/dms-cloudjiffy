import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { configuration } from './configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true, // through this option, it will fetch value from env cash, once it's load. it will not go for .env file each time.
      expandVariables: true, // to reduce the duplucation in .env file, you can use in ${}, formate.
      load: [configuration],
    }),
  ],
  providers: [],
  exports: [],
})
export class ConfigurationModule {}
