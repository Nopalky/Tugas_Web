export const KATEGORI_OPTIONS = [
  'Tanaman Hias',
  'Kaktus & Sukulen',
  'Tanaman Outdoor',
  'Tanaman Herbal',
  'Bunga',
];

// Kontrak: angka >= 0 -> teks rupiah tanpa desimal (contoh "Rp 150.000").
// Nilai bukan angka atau negatif -> "Rp 0", tidak pernah melempar error.
export function formatRupiah(angka) {
  const n = Number(angka);
  const aman = Number.isFinite(n) && n >= 0 ? n : 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(aman);
}

// Kontrak: memeriksa isi form tanaman. Mengembalikan { valid, errors }.
// Nama wajib (tanpa spasi saja), kategori harus dari daftar,
// harga dan stok harus bilangan bulat >= 0.
export function validatePlantForm(form) {
  const errors = {};
  if (!String(form.nama ?? '').trim()) {
    errors.nama = 'Nama tanaman wajib diisi.';
  }
  if (!KATEGORI_OPTIONS.includes(form.kategori)) {
    errors.kategori = 'Kategori tidak valid.';
  }
  const bulatTakNegatif = (v) => {
    if (String(v ?? '').trim() === '') return false;
    const n = Number(v);
    return Number.isInteger(n) && n >= 0;
  };
  if (!bulatTakNegatif(form.harga)) {
    errors.harga = 'Harga harus bilangan bulat >= 0.';
  }
  if (!bulatTakNegatif(form.stok)) {
    errors.stok = 'Stok harus bilangan bulat >= 0.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

// Kontrak: membuat query string untuk GET /tanaman.
// Filter bernilai default ("Semua", "semua", kosong) tidak disertakan.
export function buildTanamanQuery({
  search = '',
  kategori = 'Semua',
  tersedia = 'semua',
} = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (kategori && kategori !== 'Semua') params.set('kategori', kategori);
  if (tersedia === 'true' || tersedia === 'false') {
    params.set('tersedia', tersedia);
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}
