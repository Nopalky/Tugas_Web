import {
  Body,
  Controller,
  HttpCode,
  Post,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { AdminTokenGuard } from './admin-token.guard.js';
import { RateLimitGuard } from './rate-limit.guard.js';
import { AiService } from './ai.service.js';
import { TanamanDraftDto } from './dto/tanaman-draft.dto.js';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // Hanya membuat draf. Tidak menulis apa pun ke database.
  @Post('tanaman-draft')
  @HttpCode(200)
  @UseGuards(RateLimitGuard, AdminTokenGuard)
  draft(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        expectedType: TanamanDraftDto,
      }),
    )
    dto: TanamanDraftDto,
  ) {
    return this.aiService.draftTanaman(dto.text);
  }
}
