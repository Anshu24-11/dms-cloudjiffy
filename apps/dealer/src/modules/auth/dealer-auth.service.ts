import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@shareable/auth/jwt.service';
import {
  DealerLoginReqDto,
  DealerSendOtpReqDto,
  DealerVerifyOtpReqDto,
  DealerForgotPasswordReqDto,
  DealerResetPasswordReqDto,
  DealerSendEmailOtpReqDto,
  DealerVerifyEmailOtpReqDto,
  DealerResendSetupTokenReqDto,
  DealerSetPasswordReqDto,
} from './dto/req';
import {
  DealerLoginResDto,
  DealerResendSetupTokenResDto,
  DealerVerifyEmailOtpResDto,
  DealerVerifyOtpResDto,
} from './dto/res';
import { DealerRepository } from '@shareable/database/repository';
import { EmailService } from '@shareable/modules/email';
import { renderTemplate } from '../../mail/dealer-email-template.utility';
import { RoleEnum } from '@shareable/enum';
import axios from 'axios';
import { randomInt } from 'crypto';
import { Logger } from '@shareable/logger';

@Injectable()
export class DealerAuthService {
  constructor(
    private readonly dealerRepository: DealerRepository,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService,
    private readonly configService: ConfigService,
  ) {}

  async login(body: DealerLoginReqDto): Promise<DealerLoginResDto> {
    const { email, password } = body;

    const dealer = await this.dealerRepository.findOne({
      where: { email },
    });

    if (!dealer) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (dealer.password !== password) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (!dealer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    if (!dealer.isEmailVerified || !dealer.isPasswordChanged) {
      return {
        requiresSetup: true,
        isEmailVerified: dealer.isEmailVerified,
        isPasswordChanged: dealer.isPasswordChanged,
        dealer: {
          email: dealer.email,
        },
      };
    }

    const payload = {
      id: dealer.dealerCode,
      name: dealer.dealerName,
      email: dealer.email,
      role: RoleEnum.Dealer,
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      role: payload.role,
      requiresSetup: false,
      isEmailVerified: dealer.isEmailVerified,
      isPasswordChanged: dealer.isPasswordChanged,
      dealer: {
        dealerCode: dealer.dealerCode,
        dealerName: dealer.dealerName,
        email: dealer.email,
        mobileNumber: dealer.mobileNumber,
        isActive: dealer.isActive,
      },
    };
  }

  async sendOtp(body: DealerSendOtpReqDto) {
    const { mobileNumber } = body;

    const dealer = await this.dealerRepository.findOne({
      where: { mobileNumber },
    });

    if (!dealer) {
      throw new UnauthorizedException(
        'No Dealer found with the provided phone number',
      );
    }

    if (!dealer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    const otp = randomInt(100000, 999999).toString();
    const otpExpiryAt = new Date(Date.now() + 10 * 60 * 1000);

    const url = `http://msg.jmdinfotek.in/api/mt/SendSMS?user=SSIFAS&password=123456&senderid=SSIFAS&channel=Trans&DCS=0&flashsms=0&number=${mobileNumber}&text=OTP+for+SAISUN+iFAS+ERP+App+is:+${otp}&route=07`;

    try {
      await axios.get(url);

      dealer.otpCode = otp;
      dealer.otpExpiryAt = otpExpiryAt;
      await this.dealerRepository.save(dealer);

      return;
    } catch (error) {
      Logger.error(error?.message, error, 'sendOtp');
      throw error;
    }
  }

  async verifyOtp(body: DealerVerifyOtpReqDto): Promise<DealerVerifyOtpResDto> {
    try {
      const { mobileNumber, otp } = body;

      const dealer = await this.dealerRepository.findOne({
        where: { mobileNumber },
      });

      if (!dealer) {
        throw new UnauthorizedException(
          'No Dealer found with the provided phone number',
        );
      }

      if (!dealer.isActive) {
        throw new UnauthorizedException(
          'Your Account is currently Inactive. Kindly contact the admin for support',
        );
      }

      if (!dealer.otpCode) {
        throw new UnauthorizedException(
          'OTP not found. Please request a new OTP.',
        );
      }

      if (!dealer.otpExpiryAt || new Date() > dealer.otpExpiryAt) {
        dealer.otpCode = null;
        dealer.otpExpiryAt = null;
        await this.dealerRepository.save(dealer);
        throw new UnauthorizedException(
          'OTP has expired. Please request a new OTP.',
        );
      }

      if (dealer.otpCode !== otp) {
        throw new UnauthorizedException('Invalid OTP. Please try again.');
      }

      dealer.otpCode = null;
      dealer.otpExpiryAt = null;
      await this.dealerRepository.save(dealer);

      if (!dealer.isEmailVerified || !dealer.isPasswordChanged) {
        return {
          requiresSetup: true,
          isEmailVerified: dealer.isEmailVerified,
          isPasswordChanged: dealer.isPasswordChanged,
          dealer: {
            email: dealer.email,
          },
        };
      }

      const payload = {
        id: dealer.dealerCode,
        name: dealer.dealerName,
        email: dealer.email,
        role: RoleEnum.Dealer,
      };

      const accessToken = this.jwtService.sign(payload);

      return {
        accessToken,
        role: payload.role,
        requiresSetup: false,
        isEmailVerified: dealer.isEmailVerified,
        isPasswordChanged: dealer.isPasswordChanged,
        dealer: {
          dealerCode: dealer.dealerCode,
          dealerName: dealer.dealerName,
          email: dealer.email,
          isActive: dealer.isActive,
        },
      };
    } catch (error) {
      Logger.error(error?.message, error, 'verifyOtp');
      throw error;
    }
  }

  async sendEmailOtp(body: DealerSendEmailOtpReqDto): Promise<void> {
    const { email } = body;

    const dealer = await this.dealerRepository.findOne({
      where: { email },
    });

    if (!dealer) {
      throw new BadRequestException(
        'No Dealer found with the provided email address',
      );
    }

    if (!dealer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    const otp = randomInt(100000, 999999).toString();
    const otpExpiryAt = new Date(Date.now() + 10 * 60 * 1000);

    try {
      const html = await renderTemplate('email-verification-otp', {
        name: dealer.dealerName,
        otp,
        expiryMinutes: 10,
      });

      await this.emailService.sendMail({
        to: dealer.email,
        subject: 'Email Verification OTP',
        html,
      });

      dealer.emailOtpCode = otp;
      dealer.emailOtpExpiryAt = otpExpiryAt;
      await this.dealerRepository.save(dealer);

      return;
    } catch (error) {
      Logger.error(error?.message, error, 'sendEmailOtp');
      throw error;
    }
  }

  async verifyEmailOtp(
    body: DealerVerifyEmailOtpReqDto,
  ): Promise<DealerVerifyEmailOtpResDto> {
    try {
      const { email, otp } = body;

      const dealer = await this.dealerRepository.findOne({
        where: { email },
      });

      if (!dealer) {
        throw new BadRequestException(
          'No Dealer found with the provided email address',
        );
      }

      if (!dealer.isActive) {
        throw new UnauthorizedException(
          'Your Account is currently Inactive. Kindly contact the admin for support',
        );
      }

      if (!dealer.emailOtpCode) {
        throw new UnauthorizedException(
          'OTP not found. Please request a new OTP.',
        );
      }

      if (!dealer.emailOtpExpiryAt || new Date() > dealer.emailOtpExpiryAt) {
        dealer.emailOtpCode = null;
        dealer.emailOtpExpiryAt = null;
        await this.dealerRepository.save(dealer);
        throw new UnauthorizedException(
          'OTP has expired. Please request a new OTP.',
        );
      }

      if (dealer.emailOtpCode !== otp) {
        throw new UnauthorizedException('Invalid OTP. Please try again.');
      }

      dealer.emailOtpCode = null;
      dealer.emailOtpExpiryAt = null;
      dealer.isEmailVerified = true;
      await this.dealerRepository.save(dealer);

      if (dealer.isPasswordChanged) {
        const payload = {
          id: dealer.dealerCode,
          name: dealer.dealerName,
          email: dealer.email,
          role: RoleEnum.Dealer,
        };

        const accessToken = this.jwtService.sign(payload);

        return {
          accessToken,
          role: payload.role,
          requiresSetup: false,
          isEmailVerified: dealer.isEmailVerified,
          isPasswordChanged: dealer.isPasswordChanged,
          dealer: {
            dealerCode: dealer.dealerCode,
            dealerName: dealer.dealerName,
            email: dealer.email,
            mobileNumber: dealer.mobileNumber,
            isActive: dealer.isActive,
          },
        };
      }

      const setupToken = this.jwtService.signSetupToken({
        email: dealer.email,
        id: dealer.dealerCode,
      });
      return {
        setupToken,
        requiresSetup: true,
        isEmailVerified: dealer.isEmailVerified,
        isPasswordChanged: dealer.isPasswordChanged,
        dealer: {
          email: dealer.email,
        },
      };
    } catch (error) {
      Logger.error(error?.message, error, 'verifyEmailOtp');
      throw error;
    }
  }

  async forgotPassword(body: DealerForgotPasswordReqDto): Promise<void> {
    const { email } = body;

    const dealer = await this.dealerRepository.findOne({
      where: { email },
    });

    if (!dealer) {
      throw new BadRequestException(
        'No dealer found with the provided email address',
      );
    }

    if (!dealer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    const resetToken = this.jwtService.signResetToken({
      email: dealer.email,
      id: dealer.dealerCode,
    });

    const frontendUrl = this.configService.get<string>(
      'passwordReset.dealerFrontendUrl',
    );
    const expiryMinutes =
      this.configService.get<number>('passwordReset.expiryMinutes') ?? 15;
    const resetLink = `${frontendUrl}/reset-password?token=${resetToken}`;

    const html = await renderTemplate('forgot-password', {
      dealerName: dealer.dealerName,
      resetLink,
      expiryMinutes,
    });

    await this.emailService.sendMail({
      to: dealer.email,
      subject: 'Reset Your Password',
      html,
    });
  }

  async resetPassword(body: DealerResetPasswordReqDto): Promise<void> {
    const { token, newPassword, confirmPassword } = body;

    if (newPassword !== confirmPassword) {
      throw new BadRequestException(
        'New password and confirm password do not match',
      );
    }

    let decoded: { email: string; id: string };
    try {
      decoded = this.jwtService.verifyResetToken(token);
    } catch {
      throw new BadRequestException(
        'Password reset link is invalid or has expired',
      );
    }

    const dealer = await this.dealerRepository.findOne({
      where: {
        email: decoded.email,
        dealerCode: decoded.id,
      },
    });

    if (!dealer) {
      throw new BadRequestException(
        'Password reset link is invalid or has expired',
      );
    }

    dealer.password = newPassword;

    await this.dealerRepository.save(dealer);
  }

  async setPassword(body: DealerSetPasswordReqDto): Promise<void> {
    const { setupToken, newPassword, confirmPassword } = body;

    if (newPassword !== confirmPassword) {
      throw new BadRequestException(
        'New password and confirm password do not match',
      );
    }

    let decoded: { email: string; id: string };
    try {
      decoded = this.jwtService.verifySetupToken(setupToken);
    } catch {
      throw new BadRequestException(
        'Setup token is invalid or has expired. Please restart the verification process.',
      );
    }

    const dealer = await this.dealerRepository.findOne({
      where: {
        email: decoded.email,
        dealerCode: decoded.id,
      },
    });

    if (!dealer) {
      throw new BadRequestException(
        'Setup token is invalid or has expired. Please restart the verification process.',
      );
    }

    dealer.password = newPassword;
    dealer.isPasswordChanged = true;
    await this.dealerRepository.save(dealer);
  }

  async resendSetupToken(
    body: DealerResendSetupTokenReqDto,
  ): Promise<DealerResendSetupTokenResDto> {
    const { email } = body;

    const dealer = await this.dealerRepository.findOne({
      where: { email },
    });

    if (!dealer) {
      throw new BadRequestException(
        'No dealer found with the provided email address',
      );
    }

    if (!dealer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    if (!dealer.isEmailVerified) {
      throw new BadRequestException(
        'Email is not verified. Please complete email verification first.',
      );
    }

    if (dealer.isPasswordChanged) {
      throw new BadRequestException(
        'Password has already been set. Please try login.',
      );
    }

    const setupToken = this.jwtService.signSetupToken({
      email: dealer.email,
      id: dealer.dealerCode,
    });

    return { setupToken };
  }
}
