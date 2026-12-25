import { useCallback, useEffect, useState } from 'react';
import {
  Leaf,
  Package,
  Plus,
  RefreshCw,
  Search,
  Sprout,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  createTanaman,
  deleteTanaman,
  fetchStats,
  fetchTanaman,
  updateTanaman,
} from './api/tanamanApi';
import PlantCard from './components/PlantCard';
import PlantFormModal from './components/PlantFormModal';

const KATEGORI_FILTER = [
  'Semua',
  'Tanaman Hias',
  'Kaktus & Sukulen',
  'Tanaman Outdoor',
  'Tanaman Herbal',
  'Bunga',
];

const PAGE_SIZE = 6;

export default function App() {
  const [plants, setPlants] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    tersedia: 0,
    habis: 0,
    totalStok: 0,
  });
  const [search, setSearch] = useState('');
  const [kategori, setKategori] = useState('Semua');
  const [tersediaFilter, setTersediaFilter] = useState('semua');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [listData, statsData] = await Promise.all([
        fetchTanaman({ search, kategori, tersedia: tersediaFilter }),
        fetchStats(),
      ]);
      setPlants(listData);
      setStats(statsData);
      setVisibleCount(PAGE_SIZE);
    } catch (err) {
      setError(
        err.message ||
          'Gagal terhubung ke backend. Pastikan server NestJS berjalan di port 3000.',
      );
    } finally {
      setLoading(false);
    }
  }, [search, kategori, tersediaFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadData]);

  const handleOpenCreate = () => {
    setEditingPlant(null);
    setModalOpen(true);
  };

  const handleOpenEdit = useCallback((plant) => {
    setEditingPlant(plant);
    setModalOpen(true);
  }, []);

  const handleSubmitForm = async (payload) => {
    setSubmitting(true);
    setError('');
    try {
      if (editingPlant) {
        await updateTanaman(editingPlant.id, payload);
      } else {
        await createTanaman(payload);
      }
      setModalOpen(false);
      setEditingPlant(null);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleTersedia = useCallback(
    async (plant) => {
      setError('');
      try {
        await updateTanaman(plant.id, { tersedia: !plant.tersedia });
        await loadData();
      } catch (err) {
        setError(err.message);
      }
    },
    [loadData],
  );

  const handleDelete = useCallback(
    async (plant) => {
      if (!window.confirm(`Hapus "${plant.nama}" dari katalog?`)) return;
      setError('');
      try {
        await deleteTanaman(plant.id);
        await loadData();
      } catch (err) {
        setError(err.message);
      }
    },
    [loadData],
  );

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-stone-900">
                FloraCek
              </h1>
              <p className="text-xs text-stone-500 sm:text-sm">
                Katalog Tanaman & Cek Ketersediaan Stok (PostgreSQL + Prisma)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" />
              Tambah Tanaman
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-medium">Total Jenis</span>
              <Sprout className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-stone-900">
              {stats.total}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-medium">Tersedia</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-emerald-600">
              {stats.tersedia}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-medium">Stok Habis</span>
              <XCircle className="h-4 w-4 text-rose-500" />
            </div>
            <p className="mt-2 text-2xl font-bold text-rose-600">
              {stats.habis}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-medium">Total Unit Stok</span>
              <Package className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-stone-900">
              {stats.totalStok}
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Cari nama tanaman..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-stone-200 py-2 pr-3.5 pl-10 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="rounded-xl border border-stone-200 px-3.5 py-2 text-sm text-stone-700 focus:border-emerald-500 focus:outline-none"
              >
                {KATEGORI_FILTER.map((item) => (
                  <option key={item} value={item}>
                    {item === 'Semua' ? 'Semua Kategori' : item}
                  </option>
                ))}
              </select>

              <div className="flex rounded-xl bg-stone-100 p-1 text-xs font-medium">
                {[
                  { value: 'semua', label: 'Semua' },
                  { value: 'true', label: 'Tersedia' },
                  { value: 'false', label: 'Habis' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTersediaFilter(opt.value)}
                    className={`flex-1 rounded-lg px-3 py-1.5 transition sm:flex-none ${
                      tersediaFilter === opt.value
                        ? 'bg-white text-emerald-700 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        <section className="mt-6">
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-72 animate-pulse rounded-2xl border border-stone-200 bg-white"
                />
              ))}
            </div>
          ) : plants.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
              <Sprout className="mx-auto h-10 w-10 text-stone-400" />
              <h3 className="mt-3 text-base font-semibold text-stone-800">
                Belum ada tanaman ditemukan
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                Tambahkan tanaman baru atau ubah filter pencarianmu.
              </p>
              <button
                type="button"
                onClick={handleOpenCreate}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" />
                Tambah Tanaman Pertama
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {plants.slice(0, visibleCount).map((plant) => (
                <PlantCard
                  key={plant.id}
                  tanaman={plant}
                  onToggleTersedia={handleToggleTersedia}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}

          {!loading && plants.length > visibleCount && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-xl border border-stone-200 bg-white px-5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
              >
                Tampilkan lebih banyak ({plants.length - visibleCount} lagi)
              </button>
            </div>
          )}
        </section>
      </main>

      <PlantFormModal
        isOpen={modalOpen}
        initialData={editingPlant}
        onClose={() => {
          setModalOpen(false);
          setEditingPlant(null);
        }}
        onSubmit={handleSubmitForm}
        submitting={submitting}
      />
    </div>
  );
}
