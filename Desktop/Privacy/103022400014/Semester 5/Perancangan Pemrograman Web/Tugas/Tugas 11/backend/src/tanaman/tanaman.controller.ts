import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TanamanService } from './tanaman.service.js';
import { CreateTanamanDto } from './dto/create-tanaman.dto.js';
import { UpdateTanamanDto } from './dto/update-tanaman.dto.js';

@Controller('tanaman')
export class TanamanController {
  constructor(private readonly tanamanService: TanamanService) {}

  @Post()
  create(@Body() createTanamanDto: CreateTanamanDto) {
    return this.tanamanService.create(createTanamanDto);
  }

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('kategori') kategori?: string,
    @Query('tersedia') tersedia?: string,
  ) {
    return this.tanamanService.findAll({ search, kategori, tersedia });
  }

  @Get('stats')
  getStats() {
    return this.tanamanService.getStats();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tanamanService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTanamanDto: UpdateTanamanDto,
  ) {
    return this.tanamanService.update(id, updateTanamanDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tanamanService.remove(id);
  }
}
