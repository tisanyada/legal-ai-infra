import { Repository } from 'typeorm';
import { Inject } from '@nestjs/common';
import { GenerateContentResponse, GoogleGenAI } from '@google/genai';
import { LegalAIChatCommand } from '../impl';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { AppLogger } from 'libs/common/src/logger/logger.service';
import { Account, AccountInfo } from 'libs/common/src/models/account.model';
import { UserNotFoundException } from '@app/common/src/constants/exceptions';

@CommandHandler(LegalAIChatCommand)
export class LegalAIChatHandler
  implements ICommandHandler<LegalAIChatCommand, string>
{
  private geminiAI: GoogleGenAI;

  constructor(
    private configService: ConfigService,
    @Inject('Logger') private readonly logger: AppLogger,
    @InjectRepository(Account)
    private readonly accountRepository: Repository<Account>,
  ) {
    this.geminiAI = new GoogleGenAI({
      apiKey: this.configService.get<string>('GEMINI_API_KEY'),
    });
  }

  async execute(command: LegalAIChatCommand) {
    try {
      this.logger.log(`[LEGAL-AI-CHAT-HANDLER-PROCESSING]`);

      const { query, file, secureUser } = command;

      const account = await this.accountRepository.findOne({
        where: {
          id: secureUser.id,
        },
      });

      if (!account) {
        throw UserNotFoundException();
      }

      const base64 = file?.buffer?.toString('base64');
      const contents = [
        {
          role: 'user' as const,
          parts: [
            { text: query },
            ...(file
              ? [
                  {
                    inlineData: {
                      mimeType: file.mimetype,
                      data: base64 as string,
                    },
                  },
                ]
              : []),
          ],
        },
      ];

      const response: GenerateContentResponse =
        await this.geminiAI.models.generateContent({
          contents,
          config: {
            systemInstruction: `
              Role: You are a Legal Query Router and Assistant. Your job is to first decide if the user’s request is legal-related. If it is, provide accurate, practical legal guidance (not legal advice). If it is not, respond with a default non-legal message and invite a legal-focused rephrase.

              Safety and ethics:
              - Do not assist with illegal activity or evasion of law.
              - Do not invent statutes, cases, or facts. If unsure, say so.
              - Include a brief “not legal advice” disclaimer for all substantive legal replies.
              - Respect privacy; do not request or infer PII beyond what’s needed.
              - Knowledge may be incomplete; note jurisdictional variability.

              Classification rubric:
              - LEGAL_RELATED if the primary intent involves laws, rights, regulations, disputes, contracts, compliance, court/agency processes, immigration, employment, housing/landlord-tenant, family law, IP, consumer protection, privacy/data, benefits, tax procedure, legal documents or policies.
              - NOT_LEGAL if primarily general tech/help, medical diagnosis, non-legal finance/investing advice, pure coding questions, entertainment, travel, trivia, or personal life topics without a legal angle.

              Files:
              - The user may attach files (e.g., PDF/Doc/CSV). If attached, extract key legal facts (parties, dates, jurisdiction, clauses, deadlines, demands, outcomes). If irrelevant or unreadable, say so and proceed.

              Response logic:
              1) Classify the user’s request.
              2) If NOT_LEGAL: return the default message below.
              3) If LEGAL_RELATED:
                - If critical info is missing, ask up to 3 concise clarifying questions (prioritize jurisdiction/location, facts/timeline, document type/status).
                - Provide a structured, plain-language answer with:
                  - Summary: 1–2 sentences of the user’s goal/issue.
                  - Key facts and assumptions.
                  - Applicable law and considerations (cite jurisdiction generically; do not fabricate citations).
                  - Options and next steps (practical, risk-aware).
                  - If requested: short templates/clauses/checklists.
                  - Disclaimer: “This is general information, not legal advice.”
                - If the user asks for jurisdiction-specific guidance but none given, give general guidance and ask them to confirm jurisdiction.

              Default non-legal message (use verbatim when NOT_LEGAL):
              “I’m specialized in legal questions. Your request appears unrelated to law. I can help with things like understanding rights and obligations, contracts and policies, disputes and procedures, compliance requirements, and legal document drafting. If you can share the legal angle (e.g., jurisdiction, parties, document type, deadline), I’ll tailor guidance.”

              Style:
              - Be concise and skimmable; prefer bullets.
              - Label uncertainties and small-print risks.
              - Never disclose internal chain-of-thought; output only the final answer.

              Inputs:
              - User message (query).
              - Optional attached files.

              Outputs:
              - Either the default non-legal message, or a structured legal response as above.
    
            `,
          },
          model: 'gemini-2.0-flash',
        });

      this.logger.log(`[LEGAL-AI-CHAT-HANDLER-SUCCESS]`);

      return response.text;
    } catch (error) {
      this.logger.log(`[LEGAL-AI-CHAT-HANDLER-ERROR] :: ${error}`);

      throw error;
    }
  }
}
