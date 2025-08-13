import {
  OAuthSigninDTO,
  CreateAccountDTO,
  ResetPasswordDTO,
  ForgotPasswordDTO,
  ResetPasswordVerificationDTO,
  CompleteSignupVerificationDTO,
} from '../interface';
import { CommandBus } from '@nestjs/cqrs';
import {
  SigninDTO,
  SigninResponsePayload,
  SignupResponsePayload,
  SignupVerificationResponsePayload,
  ResetPasswordOTPVerificationResponsePayload,
} from '../interface';
import { AuthService } from '../services/auth.service';
import { Body, Controller, Post, Req } from '@nestjs/common';
import {
  SignInCommand,
  OAuthSignInCommand,
  CreateAccountCommand,
  ResetPasswordCommand,
  ForgotPasswordCommand,
  ResetPasswordOTpVerificationCommand,
} from '../commands/impl';
import authUtils from 'libs/common/src/security/auth.utils';
import { ApiConflictResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';

@Controller({ path: '' })
export class AuthController {
  constructor(
    public command: CommandBus,
    public readonly authService: AuthService,
  ) {}

  @ApiTags('auth')
  @Post('signup')
  @ApiOkResponse({ type: SignupResponsePayload })
  @ApiConflictResponse()
  async signUp(
    @Body() body: CreateAccountDTO,
    @Req() req: Request,
  ): Promise<SignupResponsePayload> {
    return await this.command.execute(
      new CreateAccountCommand(authUtils.getOriginHeader(req), body),
    );
  }

  @ApiTags('auth')
  @Post('signin')
  @ApiOkResponse({ type: SigninResponsePayload })
  @ApiConflictResponse()
  async signIn(
    @Body() body: SigninDTO,
    @Req() req: Request,
  ): Promise<SigninResponsePayload> {
    return await this.command.execute(
      new SignInCommand(authUtils.getOriginHeader(req), body),
    );
  }

  @ApiTags('auth')
  @Post('signin-oauth')
  @ApiOkResponse({ type: SigninResponsePayload })
  @ApiConflictResponse()
  async signinOAuth(
    @Body() body: OAuthSigninDTO,
    @Req() req: Request,
  ): Promise<SigninResponsePayload> {
    return await this.command.execute(
      new OAuthSignInCommand(authUtils.getOriginHeader(req), body),
    );
  }

  @ApiTags('password')
  @Post('forgot-password')
  @ApiOkResponse()
  @ApiConflictResponse()
  async forgotPassword(@Body() body: ForgotPasswordDTO, @Req() req: Request) {
    return await this.command.execute(
      new ForgotPasswordCommand(authUtils.getOriginHeader(req), body),
    );
  }

  @ApiTags('password')
  @Post('reset-password')
  @ApiOkResponse()
  @ApiConflictResponse()
  async resetPassword(@Body() body: ResetPasswordDTO, @Req() req: Request) {
    return await this.command.execute(
      new ResetPasswordCommand(authUtils.getOriginHeader(req), body),
    );
  }

  @ApiTags('password')
  @Post('reset-password-otp-verification')
  @ApiOkResponse({ type: ResetPasswordOTPVerificationResponsePayload })
  @ApiConflictResponse()
  async resetPasswordOtpVerification(
    @Body() body: ResetPasswordVerificationDTO,
    @Req() req: Request,
  ): Promise<ResetPasswordOTPVerificationResponsePayload> {
    return await this.command.execute(
      new ResetPasswordOTpVerificationCommand(
        authUtils.getOriginHeader(req),
        body,
      ),
    );
  }
}
