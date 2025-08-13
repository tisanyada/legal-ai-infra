import { DeleteAccountHandler } from './DeleteAccountHandler';
import { UpdateAccountNameHandler } from './UpdateAccountNameHandler';
import { UpdateProfileImageHandler } from './UpdateProfileImageHandler';
import { UpdateAccountEmailHandler } from './UpdateAccountEmailHandler';
import { UpdateAccountPasswordHandler } from './UpdateAccountPasswordHandler';
import { UpdateAccountFCMTokenHandler } from './UpdateAccountFCMTokenHandler';
import { VerifyNewAccountEmailHandler } from './VerifyNewAccountEmailHandler';

export const AccountServiceCommandHandlers = [
  DeleteAccountHandler,
  UpdateAccountNameHandler,
  UpdateProfileImageHandler,
  UpdateAccountEmailHandler,
  UpdateAccountFCMTokenHandler,
  UpdateAccountPasswordHandler,
  VerifyNewAccountEmailHandler,
];
