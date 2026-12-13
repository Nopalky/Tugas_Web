import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';
import { CreateTanamanDto } from './dto/create-tanaman.dto.js';
import { UpdateTanamanDto } from './dto/update-tanaman.dto.js';

export interface TanamanFilter {
  search?: string;
  kategori?: string;
  tersedia?: string;
}

@Injectable()
export class TanamanService {
  constructor(private readonly prisma: PrismaService) {}

  private parseNonNegativeInt(value: number, label: string): number {
    const parsed = Number(value);
    if (Number.isNaN(parsed) || parsed < 0) {
      throw new BadRequestException(`${label} harus berupa angka >= 0.`);
    }
    return parsed;
  }

  async create(dto: CreateTanamanDto) {
    if (!dto.nama?.trim() || !dto.kategori?.trim()) {
      throw new BadRequestException('Nama dan kategori tanaman wajib diisi.');
    }

    const harga = this.parseNonNegativeInt(dto.harga, 'Harga');
    const stok =
      dto.stok !== undefined ? this.parseNonNegativeInt(dto.stok, 'Stok') : 0;

    return this.prisma.tanaman.create({
      data: {
        nama: dto.nama.trim(),
        kategori: dto.kategori.trim(),
        harga,
        stok,
        tersedia: dto.tersedia ?? stok > 0,
        deskripsi: dto.deskripsi?.trim() || null,
        gambarUrl: dto.gambarUrl?.trim() || null,
      },
    });
  }

  async findAll(filter: TanamanFilter = {}) {
    const where: Prisma.TanamanWhereInput = {};

    if (filter.search?.trim()) {
      where.nama = {
        contains: filter.search.trim(),
        mode: 'insensitive',
      };
    }

    if (filter.kategori?.trim() && filter.kategori !== 'Semua') {
      where.kategori = filter.kategori.trim();
    }

    if (filter.tersedia === 'true' || filter.tersedia === 'false') {
      where.tersedia = filter.tersedia === 'true';
    }

    return this.prisma.tanaman.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async getStats() {
    const [total, tersedia, habis, agregatStok, perKategori] =
      await Promise.all([
        this.prisma.tanaman.count(),
        this.prisma.tanaman.count({ where: { tersedia: true } }),
        this.prisma.tanaman.count({ where: { tersedia: false } }),
        this.prisma.tanaman.aggregate({
          _sum: { stok: true },
        }),
        this.prisma.tanaman.groupBy({
          by: ['kategori'],
          _count: { id: true },
        }),
      ]);

    return {
      total,
      tersedia,
      habis,
      totalStok: agregatStok._sum.stok ?? 0,
      perKategori: perKategori.map((item) => ({
        kategori: item.kategori,
        jumlah: item._count.id,
      })),
    };
  }

  async findOne(id: number) {
    const tanaman = await this.prisma.tanaman.findUnique({
      where: { id },
    });

    if (!tanaman) {
      throw new NotFoundException(`Tanaman dengan ID ${id} tidak ditemukan.`);
    }

    return tanaman;
  }

  async update(id: number, dto: UpdateTanamanDto) {
    await this.findOne(id);

    const data: Prisma.TanamanUpdateInput = {};

    if (dto.nama !== undefined) {
      if (!dto.nama.trim()) {
        throw new BadRequestException('Nama tanaman tidak boleh kosong.');
      }
      data.nama = dto.nama.trim();
    }

    if (dto.kategori !== undefined) {
      if (!dto.kategori.trim()) {
        throw new BadRequestException('Kategori tanaman tidak boleh kosong.');
      }
      data.kategori = dto.kategori.trim();
    }

    if (dto.harga !== undefined) {
      data.harga = this.parseNonNegativeInt(dto.harga, 'Harga');
    }

    if (dto.stok !== undefined) {
      data.stok = this.parseNonNegativeInt(dto.stok, 'Stok');
    }

    if (dto.tersedia !== undefined) {
      data.tersedia = Boolean(dto.tersedia);
    }

    if (dto.deskripsi !== undefined) {
      data.deskripsi = dto.deskripsi?.trim() || null;
    }

    if (dto.gambarUrl !== undefined) {
      data.gambarUrl = dto.gambarUrl?.trim() || null;
    }

    return this.prisma.tanaman.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.tanaman.delete({
      where: { id },
    });
  }
}
