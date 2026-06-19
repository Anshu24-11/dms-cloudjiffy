import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class SyncApiKeyGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey) {
      throw new UnauthorizedException('API key is required');
    }

    const configuredApiKey =
      this.configService.get<string>('apiKeys.syncApiKey');

    if (!configuredApiKey) {
      throw new UnauthorizedException('Sync API key is not configured');
    }

    const keyFromRequest = Buffer.from(apiKey);
    const configuredKey = Buffer.from(configuredApiKey);
    if (
      keyFromRequest.length !== configuredKey.length ||
      !crypto.timingSafeEqual(keyFromRequest, configuredKey)
    ) {
      throw new UnauthorizedException('Invalid API key');
    }

    return true;
  }
}
