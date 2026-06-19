import { Module } from '@nestjs/common';
import { ManufacturerAuthController } from './manufacturer-auth.controller';
import { ManufacturerAuthService } from './manufacturer-auth.service';
import { JwtService } from '@shareable/auth/jwt.service';
import { ManufacturerRepository } from '@shareable/database/repository';
import { EmailModule } from '@shareable/modules/email';

@Module({
  imports: [EmailModule],
  controllers: [ManufacturerAuthController],
  providers: [ManufacturerRepository, ManufacturerAuthService, JwtService],
})
export class ManufacturerAuthModule {}
