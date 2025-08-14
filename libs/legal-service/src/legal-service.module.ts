import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentBuilder } from '@nestjs/swagger';
import { LegalService } from './services/legal.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LegalServiceEventHandlers } from './events/handlers';
import { LegalServiceQueryHandlers } from './queries/handlers';
import { Account } from '@app/common/src/models/account.model';
import { setupSwaggerDocument } from '../../common/src/swagger';
import { AppLogger } from '../../common/src/logger/logger.service';
import { LegalServiceCommandHandlers } from './commands/handlers';
import { LegalController } from './controllers/legal.controller';
import { GetSystemJWTModule } from 'libs/common/src/middlewares/config';
import { Notification } from '@app/common/src/models/notification.model';

@Module({
  imports: [
    CqrsModule,
    ConfigModule,
    GetSystemJWTModule(),
    TypeOrmModule.forFeature([Account, Notification]),
  ],
  controllers: [LegalController],
  providers: [
    LegalService,
    {
      provide: 'Logger',
      useClass: AppLogger,
    },
    ...LegalServiceQueryHandlers,
    ...LegalServiceEventHandlers,
    ...LegalServiceCommandHandlers,
  ],
  exports: [LegalService],
})
export class LegalServiceModule {
  constructor(private configService: ConfigService) {
    setupSwaggerDocument(
      'legal-service',
      new DocumentBuilder()
        .addBearerAuth()
        .addServer(this.configService.get<string>('API_HOST'))
        .setTitle('Legal Docs')
        .setDescription('Legal endpoints...')
        .setVersion('1.0')
        .build(),
    )(LegalServiceModule);
  }
}
