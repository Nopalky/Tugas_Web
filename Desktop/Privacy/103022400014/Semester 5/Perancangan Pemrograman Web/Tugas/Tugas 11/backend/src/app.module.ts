import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AiModule } from './ai/ai.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { TanamanModule } from './tanaman/tanaman.module.js';

@Module({
  imports: [PrismaModule, TanamanModule, AiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
