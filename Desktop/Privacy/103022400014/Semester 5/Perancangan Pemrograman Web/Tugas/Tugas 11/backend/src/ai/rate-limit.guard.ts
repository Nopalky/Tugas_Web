import {
  CanActivate,
  ExecutionContext,
  HttpException,
  Injectable,
} from '@nestjs/common';
import type { Request } from 'express';

const WINDOW_MS = 60_000;
const MAX_REQUEST = 10;

// Pembatas sederhana di memori: maksimal 10 request per menit per IP.
@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly hits = new Map<string, number[]>();

  canActivate(context: ExecutionContext): boolean {
    const ip = context.switchToHttp().getRequest<Request>().ip ?? 'unknown';
    const now = Date.now();
    const recent = (this.hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_REQUEST) {
      throw new HttpException('Terlalu banyak permintaan. Coba lagi sebentar.', 429);
    }
    this.hits.set(ip, [...recent, now]);
    return true;
  }
}
