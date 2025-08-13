import { Repository } from 'typeorm';
import { Inject } from '@nestjs/common';
import { CreateAccountCommand } from '../impl';
import { InjectRepository } from '@nestjs/typeorm';
import { SigninResponsePayload } from '../../interface';
import { Account } from '@app/common/src/models/account.model';
import { AuthService } from '../../services/auth.service';
import authUtils from 'libs/common/src/security/auth.utils';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { AppLogger } from 'libs/common/src/logger/logger.service';
import { EmailAlreadyUsedException } from 'libs/common/src/constants/exceptions';

@CommandHandler(CreateAccountCommand)
export class CreateAccountHandler
  implements ICommandHandler<CreateAccountCommand, SigninResponsePayload>
{
  constructor(
    private readonly authService: AuthService,
    @Inject('Logger') private readonly logger: AppLogger,
    @InjectRepository(Account)
    private readonly userRepository: Repository<Account>,
  ) {}

  async execute(command: CreateAccountCommand) {
    try {
      this.logger.log(`[CREATE-ACCOUNT-HANDLER-PROCESSING]`);

      const { payload } = command;

      const existingUser = await this.userRepository.findOne({
        where: {
          email: payload.email,
        },
      });

      if (existingUser) {
        throw EmailAlreadyUsedException();
      }

      const password = await authUtils.hashPassword(payload.password);

      const newAccount = await this.userRepository.save({
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email,
        password,
      });

      this.logger.log(`[CREATE-ACCOUNT-HANDLER-SUCCESS]`);

      return {
        token: await this.authService.generateUserJWT(newAccount),
      } as SigninResponsePayload;
    } catch (error) {
      this.logger.log(`[CREATE-ACCOUNT-HANDLER-ERROR] :: ${error}`);
      console.log(error);

      throw error;
    }
  }
}
