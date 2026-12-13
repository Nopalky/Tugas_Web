import { Module } from '@nestjs/common';
import { TanamanController } from './tanaman.controller.js';
import { TanamanService } from './tanaman.service.js';

@Module({
  controllers: [TanamanController],
  providers: [TanamanService],
})
export class TanamanModule {}
