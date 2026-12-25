import { describe, expect, it } from 'vitest';
import {
  buildTanamanQuery,
  formatRupiah,
  validatePlantForm,
} from './tanaman.js';

const rp = (s) => s.replace(/\u00a0/g, ' ');
const formValid = {
  nama: 'Monstera',
  kategori: 'Tanaman Hias',
  harga: '150000',
  stok: '5',
};

describe('formatRupiah', () => {
  it('memformat angka biasa (happy path)', () => {
    // Arrange
    const input = 150000;
    // Act
    const hasil = formatRupiah(input);
    // Assert
    expect(rp(hasil)).toBe('Rp 150.000');
  });

  it('memformat nol', () => {
    expect(rp(formatRupiah(0))).toBe('Rp 0');
  });

  it('input tidak valid atau negatif menjadi Rp 0 (edge case)', () => {
    expect(rp(formatRupiah('abc'))).toBe('Rp 0');
    expect(rp(formatRupiah(undefined))).toBe('Rp 0');
    expect(rp(formatRupiah(-500))).toBe('Rp 0');
  });
});

describe('validatePlantForm', () => {
  it('form lengkap dinyatakan valid (happy path)', () => {
    const hasil = validatePlantForm(formValid);
    expect(hasil).toEqual({ valid: true, errors: {} });
  });

  it('nama kosong atau hanya spasi ditolak (edge case)', () => {
    const hasil = validatePlantForm({ ...formValid, nama: '   ' });
    expect(hasil.valid).toBe(false);
    expect(hasil.errors.nama).toBeDefined();
  });

  it('harga negatif, desimal, atau kosong ditolak', () => {
    for (const harga of ['-1', '10.5', '']) {
      const hasil = validatePlantForm({ ...formValid, harga });
      expect(hasil.errors.harga).toBeDefined();
    }
  });

  it('kategori di luar daftar ditolak', () => {
    const hasil = validatePlantForm({ ...formValid, kategori: 'Mobil' });
    expect(hasil.errors.kategori).toBeDefined();
  });

  it('stok 0 masih valid', () => {
    expect(validatePlantForm({ ...formValid, stok: '0' }).valid).toBe(true);
  });
});

describe('buildTanamanQuery', () => {
  it('menyusun semua filter (happy path)', () => {
    const q = buildTanamanQuery({
      search: ' monstera ',
      kategori: 'Tanaman Hias',
      tersedia: 'true',
    });
    expect(q).toBe('?search=monstera&kategori=Tanaman+Hias&tersedia=true');
  });

  it('filter default menghasilkan string kosong (edge case)', () => {
    expect(buildTanamanQuery()).toBe('');
    expect(
      buildTanamanQuery({ search: '  ', kategori: 'Semua', tersedia: 'semua' }),
    ).toBe('');
  });

  it('nilai tersedia selain true/false diabaikan', () => {
    expect(buildTanamanQuery({ tersedia: 'mungkin' })).toBe('');
  });

  it('karakter khusus di-encode', () => {
    expect(buildTanamanQuery({ kategori: 'Kaktus & Sukulen' })).toBe(
      '?kategori=Kaktus+%26+Sukulen',
    );
  });
});
