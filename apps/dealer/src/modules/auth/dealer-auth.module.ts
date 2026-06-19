import { Module } from '@nestjs/common';
import { DealerAuthController } from './dealer-auth.controller';
import { DealerAuthService } from './dealer-auth.service';
import { JwtService } from '@shareable/auth/jwt.service';
import { DealerRepository } from '@shareable/database/repository';
import { EmailModule } from '@shareable/modules/email';

@Module({
  imports: [EmailModule],
  controllers: [DealerAuthController],
  providers: [DealerRepository, DealerAuthService, JwtService],
})
export class DealerAuthModule {}
