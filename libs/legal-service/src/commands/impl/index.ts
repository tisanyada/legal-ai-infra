import {
} from '../../interface';
import { SecureUserPayload } from '@app/common/src/interface';

export class LegalAIChatCommand {
  constructor(
    public readonly query: string,
    public readonly secureUser: SecureUserPayload,
    public readonly file?: Express.Multer.File,
  ) {}
}
