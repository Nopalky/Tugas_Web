export class CreateTanamanDto {
  nama: string;
  kategori: string;
  harga: number;
  stok?: number;
  tersedia?: boolean;
  deskripsi?: string;
  gambarUrl?: string;
}
