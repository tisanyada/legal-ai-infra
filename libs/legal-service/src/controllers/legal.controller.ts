import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Query,
  UploadedFile,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBody,
  ApiTags,
  ApiQuery,
  ApiConsumes,
  ApiOkResponse,
  ApiBearerAuth,
  ApiConflictResponse,
} from '@nestjs/swagger';
import { CommandBus } from '@nestjs/cqrs';
import { LegalService } from '../services/legal.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '@app/common/src/auth/jwt-auth.guard';
import { LegalAIChatHandler } from '../commands/handlers/LegalAIChatHandler';
import { SecureUser } from '@app/common/src/decorator/user.decorator';
import { SecureUserPayload } from '@app/common/src/interface';
import { LegalAIChatCommand } from '../commands/impl';

@Controller({ path: 'legal' })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class LegalController {
  constructor(
    public command: CommandBus,
    public readonly accountService: LegalService,
  ) {}

  @ApiTags('chat')
  @Post('complete-legal-ai-chat')
  @ApiOkResponse({ type: String })
  @UseInterceptors(FileInterceptor('file'))
  @ApiQuery({
    type: String,
    name: 'query',
    required: true,
    description: 'Query of the legal document.',
    example:
      'Can you generate for me an employment letter sample for an AI company',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Upload an image file of your test strip.',
    required: true,
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiConflictResponse()
  async legalAIChat(
    @Query('query') query: string,
    @SecureUser() secureUser: SecureUserPayload,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<string> {
    return await this.command.execute(
      new LegalAIChatCommand(query, secureUser, file),
    );
  }
}
