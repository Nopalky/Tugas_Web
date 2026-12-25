export const KATEGORI = [
  'Tanaman Hias',
  'Kaktus & Sukulen',
  'Tanaman Outdoor',
  'Tanaman Herbal',
  'Bunga',
] as const;

export interface TanamanDraft {
  nama: string;
  kategori: (typeof KATEGORI)[number];
  harga: number | null; // null = harus diisi pengguna
  stok: number;
  tersedia: boolean;
  deskripsi: string;
}

const teks = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';

const bulat = (v: unknown, max: number): number | null =>
  typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= max ? v : null;

// Balasan model tidak dipercaya: setiap field diperiksa ulang dan diberi fallback.
export function normalize(raw: string): TanamanDraft {
  let data: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      data = parsed as Record<string, unknown>;
    }
  } catch {
    // bukan JSON: semua field memakai fallback
  }

  const stok = bulat(data.stok, 10_000) ?? 0;

  return {
    nama: teks(data.nama, 100),
    kategori:
      KATEGORI.find(
        (k) => k.toLowerCase() === teks(data.kategori, 50).toLowerCase(),
      ) ?? 'Tanaman Hias',
    harga: bulat(data.harga, 100_000_000),
    stok,
    tersedia: stok > 0, // dihitung server, tidak diambil dari model
    deskripsi: teks(data.deskripsi, 300),
  };
}
