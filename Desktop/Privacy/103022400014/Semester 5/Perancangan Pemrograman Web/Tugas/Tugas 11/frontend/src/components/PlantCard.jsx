import { memo, useState } from 'react';
import { CheckCircle2, Pencil, Sprout, Trash2, XCircle } from 'lucide-react';
import { formatRupiah } from '../utils/tanaman.js';

function PlantCard({
  tanaman,
  onToggleTersedia,
  onEdit,
  onDelete,
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition hover:shadow-md">
      <div className="relative h-44 w-full bg-emerald-50">
        {tanaman.gambarUrl && !imgError ? (
          <img
            src={tanaman.gambarUrl}
            alt={tanaman.nama}
            loading="lazy"
            decoding="async"
            width="400"
            height="176"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-700">
            <Sprout className="h-12 w-12 opacity-75" />
            <span className="mt-1.5 text-xs font-medium tracking-wide uppercase opacity-75">
              {tanaman.kategori}
            </span>
          </div>
        )}

        <span
          className={`absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-xs ${
            tanaman.tersedia
              ? 'bg-emerald-600 text-white'
              : 'bg-rose-600 text-white'
          }`}
        >
          {tanaman.tersedia ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Tersedia
            </>
          ) : (
            <>
              <XCircle className="h-3.5 w-3.5" />
              Habis
            </>
          )}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
            {tanaman.kategori}
          </span>
          <span className="text-xs font-medium text-stone-500">
            Stok: <strong className="text-stone-800">{tanaman.stok}</strong> pot
          </span>
        </div>

        <h3 className="mt-1 text-base font-bold text-stone-900">
          {tanaman.nama}
        </h3>

        <p className="mt-1 text-lg font-bold text-emerald-700">
          {formatRupiah(tanaman.harga)}
        </p>

        <p className="mt-2 line-clamp-2 flex-1 text-sm text-stone-500">
          {tanaman.deskripsi || 'Belum ada deskripsi perawatan tanaman.'}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
          <button
            type="button"
            onClick={() => onToggleTersedia(tanaman)}
            className={`flex-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              tanaman.tersedia
                ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            {tanaman.tersedia ? 'Tandai Habis' : 'Tandai Tersedia'}
          </button>

          <button
            type="button"
            onClick={() => onEdit(tanaman)}
            className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
            aria-label={`Edit ${tanaman.nama}`}
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(tanaman)}
            className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
            aria-label={`Hapus ${tanaman.nama}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(PlantCard);
