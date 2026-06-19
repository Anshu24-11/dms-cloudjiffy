import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';
import { ResetTokenPayload, SetupTokenPayload } from '@shareable/interface';

@Injectable()
export class JwtService {
  constructor(private configService: ConfigService) {}
  private readonly secret = this.configService.get<string>(
    'tokens.jwt.secret',
  ) as string;
  private readonly expiresIn = this.configService.get(
    'tokens.jwt.expiresIn',
  ) as jwt.SignOptions['expiresIn'];
  private readonly passwordResetExpiryMinutes =
    this.configService.get<number>('passwordReset.expiryMinutes') ?? 15;

  sign(payload: object): string {
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
  }

  signResetToken(payload: { email: string; id: string }): string {
    return jwt.sign(
      { ...payload, purpose: 'password-reset' as const },
      this.secret,
      { expiresIn: `${this.passwordResetExpiryMinutes}m` as const },
    );
  }

  verifyResetToken(token: string): ResetTokenPayload {
    const decoded = jwt.verify(token, this.secret) as ResetTokenPayload;

    if (decoded.purpose !== 'password-reset') {
      throw new Error('Invalid token purpose');
    }

    return decoded;
  }

  signSetupToken(payload: { email: string; id: string }): string {
    return jwt.sign(
      { ...payload, purpose: 'first-time-setup' as const },
      this.secret,
      { expiresIn: '10m' },
    );
  }

  verifySetupToken(token: string): SetupTokenPayload {
    const decoded = jwt.verify(token, this.secret) as SetupTokenPayload;

    if (decoded.purpose !== 'first-time-setup') {
      throw new Error('Invalid token purpose');
    }

    return decoded;
  }
}
