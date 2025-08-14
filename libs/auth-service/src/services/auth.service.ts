import { JwtService } from '@nestjs/jwt';
import { CommandBus } from '@nestjs/cqrs';
import { Not, In, Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Inject, Injectable } from '@nestjs/common';
import { AvailabilityCheckInfo } from '../interface';
import { Account } from '@app/common/src/models/account.model';
import { GenerateContentResponse, GoogleGenAI } from '@google/genai';
import { AppLogger } from '../../../common/src/logger/logger.service';
import { AccountStatus, UserRole } from '@app/common/src/constants/enums';

@Injectable()
export class AuthService {
  private geminiAI: GoogleGenAI;

  constructor(
    public jwtService: JwtService,
    public commandBus: CommandBus,
    private configService: ConfigService,
    @Inject('Logger') private readonly logger: AppLogger,
    @InjectRepository(Account)
    private readonly userRepository: Repository<Account>,
  ) {
    this.geminiAI = new GoogleGenAI({
      apiKey: this.configService.get<string>('GEMINI_API_KEY'),
    });
  }

  generateUserJWT(account: Account) {
    try {
      this.logger.log(`[SIGN-JWT-PROCESSING] : {User - ${account.id}}`);

      const jwt = this.jwtService.sign(
        {
          id: account.id,
          email: account.email,
        },
        {
          subject: `${account.id}`,
          secret: this.configService.get<string>('JWT_SECRET'),
          expiresIn: this.configService.get<string>('JWT_EXPIRES_IN'),
        },
      );

      this.logger.log(`[SIGN-JWT-SUCCESS]`);

      return 'Bearer ' + jwt;
    } catch (error) {
      this.logger.error(`[SIGN-JWT-ERROR] : ${error}`);
    }
  }

  async isEmailAvailable(email: string): Promise<AvailabilityCheckInfo> {
    const existingUser = await this.userRepository.exists({
      where: {
        email: email,
      },
    });

    const isAvailable = !existingUser;

    this.logger.log(`[IS-EMAIL-AVAILABLE] : ${isAvailable}`);

    return {
      isAvailable,
    };
  }

  async updateAccountStatus() {
    try {
      this.logger.log(`[UPDATE-ACCOUNT-STATUS-PROCESSING]`);

      const users = await this.userRepository.find({});

      await Promise.all(
        users.map(async (user) => {
          Object.assign(user, {
            status: AccountStatus.ACTIVE,
          });

          await this.userRepository.save(user);
        }),
      );

      this.logger.log(`[UPDATE-ACCOUNT-STATUS-SUCCESS]`);
    } catch (error) {
      this.logger.error(`[UPDATE-ACCOUNT-STATUS-ERROR] : ${error}`);
    }
  }

  async testGeminiAPI(query: string): Promise<GenerateContentResponse> {
    try {
      this.logger.log(`[TEST-GEMINI-API-PROCESSING]`);

      const response: GenerateContentResponse =
        await this.geminiAI.models.generateContent({
          contents: query,
          model: 'gemini-2.0-flash',
        });

      console.log('[AI-MANAGER-RESPONSE] :: ', response.text);

      this.logger.log(`[TEST-GEMINI-API-SUCCESS]`);

      return response;
    } catch (error) {
      this.logger.error(`[TEST-GEMINI-API-ERROR] :: ${error}`);
    }
  }
}
