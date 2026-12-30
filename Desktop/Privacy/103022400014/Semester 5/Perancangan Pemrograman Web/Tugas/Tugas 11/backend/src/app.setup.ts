import type { NestExpressApplication } from '@nestjs/platform-express';

/**
 * Konfigurasi bersama untuk instance NestJS baik saat berjalan lokal
 * maupun sebagai serverless function di Vercel.
 */
export function configureApp(app: NestExpressApplication): void {
  // Di belakang proxy Vercel, IP asli client ada di header X-Forwarded-For.
  app.set('trust proxy', 1);

  // Hanya origin frontend yang diizinkan (CORS lintas domain Vercel).
  const rawOrigins = process.env.FRONTEND_URL?.trim() || 'http://localhost:5173';
  const origins = rawOrigins
    .split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter(Boolean);

  app.enableCors({ origin: origins });
}
