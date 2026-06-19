import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@shareable/auth/jwt.service';
import {
  ManufacturerLoginReqDto,
  ManufacturerSendOtpReqDto,
  ManufacturerVerifyOtpReqDto,
  ManufacturerForgotPasswordReqDto,
  ManufacturerResetPasswordReqDto,
  ManufacturerSendEmailOtpReqDto,
  ManufacturerVerifyEmailOtpReqDto,
  ManufacturerSetPasswordReqDto,
  ManufacturerResendSetupTokenReqDto,
} from './dto/req';
import {
  ManufacturerLoginResDto,
  ManufacturerVerifyOtpResDto,
  ManufacturerVerifyEmailOtpResDto,
  ManufacturerResendSetupTokenResDto,
} from './dto/res';
import { ManufacturerRepository } from '@shareable/database/repository';
import { EmailService } from '@shareable/modules/email';
import { renderTemplate } from '../../mail/manufacturer-email-template.utility';
import { RoleEnum } from '@shareable/enum';
import { randomInt } from 'crypto';
import axios from 'axios';
import { Logger } from '@shareable/logger';

@Injectable()
export class ManufacturerAuthService {
  constructor(
    private readonly manufacturerRepository: ManufacturerRepository,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService,
    private readonly configService: ConfigService,
  ) {}

  async login(body: ManufacturerLoginReqDto): Promise<ManufacturerLoginResDto> {
    const { email, password } = body;

    const manufacturer = await this.manufacturerRepository.findOne({
      where: { email },
    });

    if (!manufacturer) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (manufacturer.password !== password) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (!manufacturer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    if (!manufacturer.isEmailVerified || !manufacturer.isPasswordChanged) {
      return {
        requiresSetup: true,
        isEmailVerified: manufacturer.isEmailVerified,
        isPasswordChanged: manufacturer.isPasswordChanged,
        manufacturer: {
          email: manufacturer.email,
        },
      };
    }

    const payload = {
      id: manufacturer.manufacturerCode,
      name: manufacturer.manufacturerName,
      email: manufacturer.email,
      role: RoleEnum.Manufacturer,
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      role: payload.role,
      requiresSetup: false,
      isEmailVerified: manufacturer.isEmailVerified,
      isPasswordChanged: manufacturer.isPasswordChanged,
      manufacturer: {
        manufacturerCode: manufacturer.manufacturerCode,
        manufacturerName: manufacturer.manufacturerName,
        email: manufacturer.email,
        mobileNumber: manufacturer.mobileNumber,
        isActive: manufacturer.isActive,
      },
    };
  }

  async sendOtp(body: ManufacturerSendOtpReqDto) {
    const { mobileNumber } = body;

    const manufacturer = await this.manufacturerRepository.findOne({
      where: { mobileNumber },
    });

    if (!manufacturer) {
      throw new UnauthorizedException(
        'No manufacturer found with the provided phone number',
      );
    }

    if (!manufacturer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    const otp = randomInt(100000, 999999).toString();
    const otpExpiryAt = new Date(Date.now() + 10 * 60 * 1000);

    const url = `http://msg.jmdinfotek.in/api/mt/SendSMS?user=SSIFAS&password=123456&senderid=SSIFAS&channel=Trans&DCS=0&flashsms=0&number=${mobileNumber}&text=OTP+for+SAISUN+iFAS+ERP+App+is:+${otp}&route=07`;

    try {
      await axios.get(url);

      manufacturer.otpCode = otp;
      manufacturer.otpExpiryAt = otpExpiryAt;
      await this.manufacturerRepository.save(manufacturer);

      return;
    } catch (error) {
      Logger.error(error?.message, error, 'sendOtp');
      throw error;
    }
  }

  async verifyOtp(
    body: ManufacturerVerifyOtpReqDto,
  ): Promise<ManufacturerVerifyOtpResDto> {
    try {
      const { mobileNumber, otp } = body;

      const manufacturer = await this.manufacturerRepository.findOne({
        where: { mobileNumber },
      });

      if (!manufacturer) {
        throw new UnauthorizedException(
          'No manufacturer found with the provided phone number',
        );
      }

      if (!manufacturer.isActive) {
        throw new UnauthorizedException(
          'Your Account is currently Inactive. Kindly contact the admin for support',
        );
      }

      if (!manufacturer.otpCode) {
        throw new UnauthorizedException(
          'OTP not found. Please request a new OTP.',
        );
      }

      if (!manufacturer.otpExpiryAt || new Date() > manufacturer.otpExpiryAt) {
        manufacturer.otpCode = null;
        manufacturer.otpExpiryAt = null;
        await this.manufacturerRepository.save(manufacturer);
        throw new UnauthorizedException(
          'OTP has expired. Please request a new OTP.',
        );
      }

      if (manufacturer.otpCode !== otp) {
        throw new UnauthorizedException('Invalid OTP. Please try again.');
      }

      manufacturer.otpCode = null;
      manufacturer.otpExpiryAt = null;
      await this.manufacturerRepository.save(manufacturer);

      if (!manufacturer.isEmailVerified || !manufacturer.isPasswordChanged) {
        return {
          requiresSetup: true,
          isEmailVerified: manufacturer.isEmailVerified,
          isPasswordChanged: manufacturer.isPasswordChanged,
          manufacturer: {
            email: manufacturer.email,
          },
        };
      }

      const payload = {
        id: manufacturer.manufacturerCode,
        name: manufacturer.manufacturerName,
        email: manufacturer.email,
        role: RoleEnum.Manufacturer,
      };

      const accessToken = this.jwtService.sign(payload);

      return {
        accessToken,
        role: payload.role,
        requiresSetup: false,
        isEmailVerified: manufacturer.isEmailVerified,
        isPasswordChanged: manufacturer.isPasswordChanged,
        manufacturer: {
          manufacturerCode: manufacturer.manufacturerCode,
          manufacturerName: manufacturer.manufacturerName,
          email: manufacturer.email,
          isActive: manufacturer.isActive,
        },
      };
    } catch (error) {
      Logger.error(error?.message, error, 'verifyOtp');
      throw error;
    }
  }

  async forgotPassword(body: ManufacturerForgotPasswordReqDto): Promise<void> {
    const { email } = body;

    const manufacturer = await this.manufacturerRepository.findOne({
      where: { email },
    });

    if (!manufacturer) {
      throw new BadRequestException(
        'No manufacturer found with the provided email address',
      );
    }

    if (!manufacturer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    const resetToken = this.jwtService.signResetToken({
      email: manufacturer.email,
      id: manufacturer.manufacturerCode,
    });

    const frontendUrl = this.configService.get<string>(
      'passwordReset.manufacturerFrontendUrl',
    );
    const expiryMinutes =
      this.configService.get<number>('passwordReset.expiryMinutes') ?? 15;
    const resetLink = `${frontendUrl}/reset-password?token=${resetToken}`;

    const html = await renderTemplate('forgot-password', {
      manufacturerName: manufacturer.manufacturerName,
      resetLink,
      expiryMinutes,
    });

    await this.emailService.sendMail({
      to: manufacturer.email,
      subject: 'Reset Your Password',
      html,
    });
  }

  async resetPassword(body: ManufacturerResetPasswordReqDto): Promise<void> {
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

    const manufacturer = await this.manufacturerRepository.findOne({
      where: {
        email: decoded.email,
        manufacturerCode: decoded.id,
      },
    });

    if (!manufacturer) {
      throw new BadRequestException(
        'Password reset link is invalid or has expired',
      );
    }

    manufacturer.password = newPassword;
    await this.manufacturerRepository.save(manufacturer);
  }

  async sendEmailOtp(body: ManufacturerSendEmailOtpReqDto): Promise<void> {
    const { email } = body;

    const manufacturer = await this.manufacturerRepository.findOne({
      where: { email },
    });

    if (!manufacturer) {
      throw new BadRequestException(
        'No manufacturer found with the provided email address',
      );
    }

    if (!manufacturer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    const otp = randomInt(100000, 999999).toString();
    const otpExpiryAt = new Date(Date.now() + 10 * 60 * 1000);

    try {
      const html = await renderTemplate('email-verification-otp', {
        name: manufacturer.manufacturerName,
        otp,
        expiryMinutes: 10,
      });

      await this.emailService.sendMail({
        to: manufacturer.email,
        subject: 'Email Verification OTP',
        html,
      });

      manufacturer.emailOtpCode = otp;
      manufacturer.emailOtpExpiryAt = otpExpiryAt;
      await this.manufacturerRepository.save(manufacturer);

      return;
    } catch (error) {
      Logger.error(error?.message, error, 'sendEmailOtp');
      throw error;
    }
  }

  async verifyEmailOtp(
    body: ManufacturerVerifyEmailOtpReqDto,
  ): Promise<ManufacturerVerifyEmailOtpResDto> {
    try {
      const { email, otp } = body;

      const manufacturer = await this.manufacturerRepository.findOne({
        where: { email },
      });

      if (!manufacturer) {
        throw new BadRequestException(
          'No manufacturer found with the provided email address',
        );
      }

      if (!manufacturer.isActive) {
        throw new UnauthorizedException(
          'Your Account is currently Inactive. Kindly contact the admin for support',
        );
      }

      if (!manufacturer.emailOtpCode) {
        throw new UnauthorizedException(
          'OTP not found. Please request a new OTP.',
        );
      }

      if (
        !manufacturer.emailOtpExpiryAt ||
        new Date() > manufacturer.emailOtpExpiryAt
      ) {
        manufacturer.emailOtpCode = null;
        manufacturer.emailOtpExpiryAt = null;
        await this.manufacturerRepository.save(manufacturer);
        throw new UnauthorizedException(
          'OTP has expired. Please request a new OTP.',
        );
      }

      if (manufacturer.emailOtpCode !== otp) {
        throw new UnauthorizedException('Invalid OTP. Please try again.');
      }

      manufacturer.emailOtpCode = null;
      manufacturer.emailOtpExpiryAt = null;
      manufacturer.isEmailVerified = true;
      await this.manufacturerRepository.save(manufacturer);

      if (manufacturer.isPasswordChanged) {
        const payload = {
          id: manufacturer.manufacturerCode,
          name: manufacturer.manufacturerName,
          email: manufacturer.email,
          role: RoleEnum.Manufacturer,
        };

        const accessToken = this.jwtService.sign(payload);

        return {
          accessToken,
          role: payload.role,
          requiresSetup: false,
          isEmailVerified: manufacturer.isEmailVerified,
          isPasswordChanged: manufacturer.isPasswordChanged,
          manufacturer: {
            manufacturerCode: manufacturer.manufacturerCode,
            manufacturerName: manufacturer.manufacturerName,
            email: manufacturer.email,
            mobileNumber: manufacturer.mobileNumber,
            isActive: manufacturer.isActive,
          },
        };
      }
      const setupToken = this.jwtService.signSetupToken({
        email: manufacturer.email,
        id: manufacturer.manufacturerCode,
      });
      return {
        setupToken,
        requiresSetup: true,
        isEmailVerified: manufacturer.isEmailVerified,
        isPasswordChanged: manufacturer.isPasswordChanged,
        manufacturer: {
          email: manufacturer.email,
        },
      };
    } catch (error) {
      Logger.error(error?.message, error, 'verifyEmailOtp');
      throw error;
    }
  }

  async setPassword(body: ManufacturerSetPasswordReqDto): Promise<void> {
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

    const manufacturer = await this.manufacturerRepository.findOne({
      where: {
        email: decoded.email,
        manufacturerCode: decoded.id,
      },
    });

    if (!manufacturer) {
      throw new BadRequestException(
        'Setup token is invalid or has expired. Please restart the verification process.',
      );
    }

    manufacturer.password = newPassword;
    manufacturer.isPasswordChanged = true;
    await this.manufacturerRepository.save(manufacturer);
  }

  async resendSetupToken(
    body: ManufacturerResendSetupTokenReqDto,
  ): Promise<ManufacturerResendSetupTokenResDto> {
    const { email } = body;

    const manufacturer = await this.manufacturerRepository.findOne({
      where: { email },
    });

    if (!manufacturer) {
      throw new BadRequestException(
        'No manufacturer found with the provided email address',
      );
    }

    if (!manufacturer.isActive) {
      throw new UnauthorizedException(
        'Your Account is currently Inactive. Kindly contact the admin for support',
      );
    }

    if (!manufacturer.isEmailVerified) {
      throw new BadRequestException(
        'Email is not verified. Please complete email verification first.',
      );
    }

    if (manufacturer.isPasswordChanged) {
      throw new BadRequestException(
        'Password has already been set. Please try login.',
      );
    }

    const setupToken = this.jwtService.signSetupToken({
      email: manufacturer.email,
      id: manufacturer.manufacturerCode,
    });

    return { setupToken };
  }
}
