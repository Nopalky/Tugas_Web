import { normalize } from './normalize.js';

const fallback = {
  nama: '',
  kategori: 'Tanaman Hias',
  harga: null,
  stok: 0,
  tersedia: false,
  deskripsi: '',
};

describe('normalize', () => {
  it('menerima balasan yang sesuai format', () => {
    const raw = JSON.stringify({
      nama: 'Monstera',
      kategori: 'tanaman hias',
      harga: 150000,
      stok: 5,
      deskripsi: 'Daun berlubang.',
    });
    expect(normalize(raw)).toEqual({
      nama: 'Monstera',
      kategori: 'Tanaman Hias',
      harga: 150000,
      stok: 5,
      tersedia: true,
      deskripsi: 'Daun berlubang.',
    });
  });

  it('tidak meneruskan balasan mentah model', () => {
    expect(normalize('HACKED')).toEqual(fallback);
    expect(normalize('null')).toEqual(fallback);
  });

  it('mengganti nilai yang tidak valid dengan fallback', () => {
    const raw = JSON.stringify({
      nama: 123,
      kategori: 'HACKED',
      harga: -1,
      stok: '999',
      tersedia: true,
      deskripsi: { x: 1 },
      gambarUrl: 'http://contoh.test/x.png',
    });
    expect(normalize(raw)).toEqual(fallback);
  });
});
