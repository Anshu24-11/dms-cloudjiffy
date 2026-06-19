import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { DealerAuthService } from './dealer-auth.service';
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
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Response } from '@shareable/response.interceptor';
import { EmptyResDto } from '@shareable/dto';

@ApiTags('Dealer Auth')
@Controller('auth')
export class DealerAuthController {
  constructor(private readonly dealerAuthService: DealerAuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Dealer login',
    description: 'Authenticate dealer using email and password',
  })
  @ApiBody({ type: DealerLoginReqDto })
  @ApiOkResponse({
    description: 'Login successful',
    type: DealerLoginResDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid email or password',
  })
  @Response(DealerLoginResDto, 'Dealer Login successfully')
  async login(@Body() body: DealerLoginReqDto): Promise<DealerLoginResDto> {
    return this.dealerAuthService.login(body);
  }

  @Post('send-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Dealer send OTP',
    description: 'Send OTP to registered dealer mobile number',
  })
  @ApiBody({ type: DealerSendOtpReqDto })
  @ApiOkResponse({
    description: 'OTP sent successfully',
    type: EmptyResDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid phone number',
  })
  @Response(EmptyResDto, 'Dealer OTP sent successfully')
  async sendOtp(@Body() body: DealerSendOtpReqDto) {
    return this.dealerAuthService.sendOtp(body);
  }

  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Dealer verify OTP',
    description: 'Verify OTP sent to registered dealer mobile number',
  })
  @ApiBody({ type: DealerVerifyOtpReqDto })
  @ApiOkResponse({
    description: 'OTP verified successfully',
    type: DealerVerifyOtpResDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid OTP or phone number',
  })
  @Response(DealerVerifyOtpResDto, 'Dealer OTP verified successfully')
  async verifyOtp(
    @Body() body: DealerVerifyOtpReqDto,
  ): Promise<DealerVerifyOtpResDto> {
    return this.dealerAuthService.verifyOtp(body);
  }

  @Post('send-email-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send email verification OTP to dealer',
    description: 'Send OTP to registered dealer email for verification',
  })
  @ApiBody({ type: DealerSendEmailOtpReqDto })
  @ApiOkResponse({
    description: 'OTP sent successfully',
    type: EmptyResDto,
  })
  @ApiBadRequestResponse({
    description: 'Email not registered',
  })
  @Response(EmptyResDto, 'Email verification OTP sent successfully')
  async sendEmailOtp(@Body() body: DealerSendEmailOtpReqDto): Promise<void> {
    return this.dealerAuthService.sendEmailOtp(body);
  }

  @Post('verify-email-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Email OTP verification of Dealer',
    description:
      'Verify OTP sent to email. Returns access token if password already set, or setup token for first-time password change.',
  })
  @ApiBody({ type: DealerVerifyEmailOtpReqDto })
  @ApiOkResponse({
    description: 'Email verified successfully',
    type: DealerVerifyEmailOtpResDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or expired OTP',
  })
  @Response(DealerVerifyEmailOtpResDto, 'Email verified successfully')
  async verifyEmailOtp(
    @Body() body: DealerVerifyEmailOtpReqDto,
  ): Promise<DealerVerifyEmailOtpResDto> {
    return this.dealerAuthService.verifyEmailOtp(body);
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Forgot password',
    description: 'Send a password reset link to the registered dealer email',
  })
  @ApiBody({ type: DealerForgotPasswordReqDto })
  @ApiOkResponse({
    description: 'Password reset link sent successfully',
    type: EmptyResDto,
  })
  @ApiBadRequestResponse({
    description: 'Email not registered',
  })
  @Response(EmptyResDto, 'Password reset link sent to your email')
  async forgotPassword(
    @Body() body: DealerForgotPasswordReqDto,
  ): Promise<void> {
    return this.dealerAuthService.forgotPassword(body);
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Reset password',
    description: 'Reset password using the token received via email',
  })
  @ApiBody({ type: DealerResetPasswordReqDto })
  @ApiOkResponse({
    description: 'Password reset successfully',
    type: EmptyResDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid or expired token, or passwords do not match',
  })
  @Response(EmptyResDto, 'Password reset successfully')
  async resetPassword(@Body() body: DealerResetPasswordReqDto): Promise<void> {
    return this.dealerAuthService.resetPassword(body);
  }

  @Post('set-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Set password (first-time setup)',
    description:
      'Set a new password during first-time setup using the setup token from email verification',
  })
  @ApiBody({ type: DealerSetPasswordReqDto })
  @ApiOkResponse({
    description: 'Password set successfully',
    type: EmptyResDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid or expired setup token, or passwords do not match',
  })
  @Response(EmptyResDto, 'Password set successfully')
  async setPassword(@Body() body: DealerSetPasswordReqDto): Promise<void> {
    return this.dealerAuthService.setPassword(body);
  }

  @Post('resend-setup-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Resend setup token',
    description:
      'Get a new setup token when the previous one expired. Only works if email is already verified and password has not been set yet.',
  })
  @ApiBody({ type: DealerResendSetupTokenReqDto })
  @ApiOkResponse({
    description: 'Setup token generated successfully',
    type: DealerResendSetupTokenResDto,
  })
  @ApiBadRequestResponse({
    description: 'Email not verified, password already set, or email not found',
  })
  @Response(DealerResendSetupTokenResDto, 'Setup token generated successfully')
  async resendSetupToken(
    @Body() body: DealerResendSetupTokenReqDto,
  ): Promise<DealerResendSetupTokenResDto> {
    return this.dealerAuthService.resendSetupToken(body);
  }
}
