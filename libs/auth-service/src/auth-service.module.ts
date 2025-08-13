import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentBuilder } from '@nestjs/swagger';
import { AuthService } from './services/auth.service';
import { Account } from '@app/common/src/models/account.model';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthServiceEventHandlers } from './events/handlers';
import { AuthController } from './controllers/auth.controller';
import { setupSwaggerDocument } from '../../common/src/swagger';
import { AuthServiceCommandHandlers } from './commands/handlers';
import { AppLogger } from '../../common/src/logger/logger.service';
import { GetSystemJWTModule } from 'libs/common/src/middlewares/config';
import { Notification } from '@app/common/src/models/notification.model';
import { AuthHelperController } from './controllers/auth.helper.controller';

@Module({
  imports: [
    CqrsModule,
    ConfigModule,
    GetSystemJWTModule(),
    TypeOrmModule.forFeature([Account, Notification]),
  ],
  providers: [
    AuthService,
    {
      provide: 'Logger',
      useClass: AppLogger,
    },
    ...AuthServiceEventHandlers,
    ...AuthServiceCommandHandlers,
  ],
  exports: [AuthService],
  controllers: [AuthController, AuthHelperController],
})
export class AuthServiceModule {
  constructor(private configService: ConfigService) {
    setupSwaggerDocument(
      'auth-service',
      new DocumentBuilder()
        .addBearerAuth()
        .addServer(this.configService.get<string>('API_HOST'))
        .setTitle('Auth Docs')
        .setDescription('Authentication endpoints...')
        .setVersion('1.0')
        .build(),
    )(AuthServiceModule);
  }
}
