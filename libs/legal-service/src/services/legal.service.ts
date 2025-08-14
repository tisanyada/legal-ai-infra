import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { CommandBus } from '@nestjs/cqrs';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Inject, Injectable } from '@nestjs/common';
import { SecureUserPayload } from '@app/common/src/interface';
import { AppLogger } from '../../../common/src/logger/logger.service';
import modelsFormatter from '@app/common/src/middlewares/models.formatter';
import { AccountInfo, Account } from '@app/common/src/models/account.model';

@Injectable()
export class LegalService {
  constructor(
    public jwtService: JwtService,
    public commandBus: CommandBus,
    private configService: ConfigService,
    @Inject('Logger') private readonly logger: AppLogger,
    @InjectRepository(Account)
    private readonly userRepository: Repository<Account>,
  ) {}

  async getDetailedProfile(
    secureUser: SecureUserPayload,
  ): Promise<AccountInfo> {
    try {
      this.logger.log('[GET-DETAILED-ACCOUNT-PROCESSING]');

      const account = await this.userRepository.findOneBy({
        id: secureUser.id,
      });

      if (!account) {
        throw new Error(`Account with id ${secureUser.id} not found`);
      }

      this.logger.log('[GET-DETAILED-ACCOUNT-SUCCESS]');

      return modelsFormatter.FormatAccountInfo(account);
    } catch (error) {
      this.logger.log(`[GET-DETAILED-ACCOUNT-ERROR] : ${error}`);

      throw error;
    }
  }
}
