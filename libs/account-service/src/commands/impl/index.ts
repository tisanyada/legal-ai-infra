import {
  DeleteAccountDTO,
  UpdateFCMTokenDTO,
  UpdateAccountNameDTO,
  UpdateProfileImageDTO,
  UpdateAccountEmailDTO,
  VerifyNewAccountEmailDTO,
  UpdateAccountPasswordDTO,
} from '../../interface';
import { SecureUserPayload } from '@app/common/src/interface';

export class UpdateAccountFCMTokenCommand {
  constructor(
    public readonly origin: string,
    public readonly payload: UpdateFCMTokenDTO,
    public readonly secureUser: SecureUserPayload,
  ) {}
}

export class UpdateProfileImageCommand {
  constructor(
    public readonly origin: string,
    public readonly secureUser: SecureUserPayload,
    public readonly payload: UpdateProfileImageDTO,
  ) {}
}

export class UpdateAccountPasswordCommand {
  constructor(
    public readonly origin: string,
    public readonly secureUser: SecureUserPayload,
    public readonly payload: UpdateAccountPasswordDTO,
  ) {}
}

export class DeleteAccountCommand {
  constructor(
    public readonly origin: string,
    public readonly secureUser: SecureUserPayload,
    public readonly payload: DeleteAccountDTO,
  ) {}
}

export class UpdateAccountNameCommand {
  constructor(
    public readonly origin: string,
    public readonly secureUser: SecureUserPayload,
    public readonly payload: UpdateAccountNameDTO,
  ) {}
}

export class UpdateAccountEmailCommand {
  constructor(
    public readonly origin: string,
    public readonly secureUser: SecureUserPayload,
    public readonly payload: UpdateAccountEmailDTO,
  ) {}
}

export class VerifyNewAccountEmailCommand {
  constructor(
    public readonly origin: string,
    public readonly secureUser: SecureUserPayload,
    public readonly payload: VerifyNewAccountEmailDTO,
  ) {}
}
