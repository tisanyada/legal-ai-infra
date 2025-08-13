import { SignInHandler } from './SigninHandler';
import { OAuthSignInHandler } from './OAuthSigninHandler';
import { CreateAccountHandler } from './CreateAccountHandler';
import { ResetPasswordHandler } from './ResetPasswordHandler';
import { ForgotPasswordHandler } from './ForgotPasswordHandler';
import { ResetPasswordOtpVerificationHandler } from './ResetPasswordOtpVerificationHandler';

export const AuthServiceCommandHandlers = [
  SignInHandler,
  OAuthSignInHandler,
  CreateAccountHandler,
  ResetPasswordHandler,
  ForgotPasswordHandler,
  ResetPasswordOtpVerificationHandler,
];
