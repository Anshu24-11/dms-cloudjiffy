import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ManufacturerAuthService } from './manufacturer-auth.service';
import {
  ManufacturerLoginReqDto,
  ManufacturerSendOtpReqDto,
  ManufacturerVerifyOtpReqDto,
  ManufacturerForgotPasswordReqDto,
  ManufacturerResetPasswordReqDto,
  ManufacturerVerifyEmailOtpReqDto,
  ManufacturerSendEmailOtpReqDto,
  ManufacturerSetPasswordReqDto,
  ManufacturerResendSetupTokenReqDto,
} from './dto/req';
import {
  ManufacturerLoginResDto,
  ManufacturerVerifyOtpResDto,
  ManufacturerVerifyEmailOtpResDto,
  ManufacturerResendSetupTokenResDto,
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

@ApiTags('Manufacturer Auth')
@Controller('auth')
export class ManufacturerAuthController {
  constructor(
    private readonly manufacturerAuthService: ManufacturerAuthService,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Manufacturer login',
    description: 'Authenticate manufacturer using email and password',
  })
  @ApiBody({ type: ManufacturerLoginReqDto })
  @ApiOkResponse({
    description: 'Login successful',
    type: ManufacturerLoginResDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid email or password',
  })
  @Response(ManufacturerLoginResDto, 'Manufacturer Login successfully')
  async login(
    @Body() body: ManufacturerLoginReqDto,
  ): Promise<ManufacturerLoginResDto> {
    return this.manufacturerAuthService.login(body);
  }

  @Post('send-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Manufacturer send OTP',
    description: 'Send OTP to registered manufacturer mobile number',
  })
  @ApiBody({ type: ManufacturerSendOtpReqDto })
  @ApiOkResponse({
    description: 'OTP sent successfully',
    type: EmptyResDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid  phone number',
  })
  @Response(EmptyResDto, 'Manufacturer OTP sent successfully')
  async sendOtp(@Body() body: ManufacturerSendOtpReqDto) {
    return this.manufacturerAuthService.sendOtp(body);
  }

  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Manufacturer verify OTP',
    description: 'Verify OTP sent to registered manufacturer mobile number',
  })
  @ApiBody({ type: ManufacturerVerifyOtpReqDto })
  @ApiOkResponse({
    description: 'OTP verified successfully',
    type: ManufacturerVerifyOtpResDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid OTP or phone number',
  })
  @Response(
    ManufacturerVerifyOtpResDto,
    'Manufacturer OTP verified successfully',
  )
  async verifyOtp(
    @Body() body: ManufacturerVerifyOtpReqDto,
  ): Promise<ManufacturerVerifyOtpResDto> {
    return this.manufacturerAuthService.verifyOtp(body);
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Forgot password',
    description:
      'Send a password reset link to the registered manufacturer email',
  })
  @ApiBody({ type: ManufacturerForgotPasswordReqDto })
  @ApiOkResponse({
    description: 'Password reset link sent successfully',
    type: EmptyResDto,
  })
  @ApiBadRequestResponse({
    description: 'Email not registered',
  })
  @Response(EmptyResDto, 'Password reset link sent to your email')
  async forgotPassword(
    @Body() body: ManufacturerForgotPasswordReqDto,
  ): Promise<void> {
    return this.manufacturerAuthService.forgotPassword(body);
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Reset password',
    description: 'Reset password using the token received via email',
  })
  @ApiBody({ type: ManufacturerResetPasswordReqDto })
  @ApiOkResponse({
    description: 'Password reset successfully',
    type: EmptyResDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid or expired token, or passwords do not match',
  })
  @Response(EmptyResDto, 'Password reset successfully')
  async resetPassword(
    @Body() body: ManufacturerResetPasswordReqDto,
  ): Promise<void> {
    return this.manufacturerAuthService.resetPassword(body);
  }

  @Post('send-email-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send verification OTP to manufacturer via Email',
    description: 'Send OTP to registered manufacturer email for verification',
  })
  @ApiBody({ type: ManufacturerSendEmailOtpReqDto })
  @ApiOkResponse({
    description: 'OTP sent successfully',
    type: EmptyResDto,
  })
  @ApiBadRequestResponse({
    description: 'Email not registered',
  })
  @Response(EmptyResDto, 'Email verification OTP sent successfully')
  async sendEmailOtp(
    @Body() body: ManufacturerSendEmailOtpReqDto,
  ): Promise<void> {
    return this.manufacturerAuthService.sendEmailOtp(body);
  }

  @Post('verify-email-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Email OTP verification of Manufacturer',
    description:
      'Verify OTP sent to email. Returns access token if password already set, or setup token for first-time password change.',
  })
  @ApiBody({ type: ManufacturerVerifyEmailOtpReqDto })
  @ApiOkResponse({
    description: 'Email verified successfully',
    type: ManufacturerVerifyEmailOtpResDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or expired OTP',
  })
  @Response(
    ManufacturerVerifyEmailOtpResDto,
    'Manufacturer email verified successfully',
  )
  async verifyEmailOtp(
    @Body() body: ManufacturerVerifyEmailOtpReqDto,
  ): Promise<ManufacturerVerifyEmailOtpResDto> {
    return this.manufacturerAuthService.verifyEmailOtp(body);
  }

  @Post('set-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Set password (first-time setup)',
    description:
      'Set a new password during first-time setup using the setup token from email verification',
  })
  @ApiBody({ type: ManufacturerSetPasswordReqDto })
  @ApiOkResponse({
    description: 'Password set successfully',
    type: EmptyResDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid or expired setup token, or passwords do not match',
  })
  @Response(EmptyResDto, 'Password set successfully')
  async setPassword(
    @Body() body: ManufacturerSetPasswordReqDto,
  ): Promise<void> {
    return this.manufacturerAuthService.setPassword(body);
  }

  @Post('resend-setup-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Resend setup token',
    description:
      'Get a new setup token when the previous one expired. Only works if email is already verified and password has not been set yet.',
  })
  @ApiBody({ type: ManufacturerResendSetupTokenReqDto })
  @ApiOkResponse({
    description: 'Setup token generated successfully',
    type: ManufacturerResendSetupTokenResDto,
  })
  @ApiBadRequestResponse({
    description: 'Email not verified, password already set, or email not found',
  })
  @Response(
    ManufacturerResendSetupTokenResDto,
    'Setup token generated successfully',
  )
  async resendSetupToken(
    @Body() body: ManufacturerResendSetupTokenReqDto,
  ): Promise<ManufacturerResendSetupTokenResDto> {
    return this.manufacturerAuthService.resendSetupToken(body);
  }
}
