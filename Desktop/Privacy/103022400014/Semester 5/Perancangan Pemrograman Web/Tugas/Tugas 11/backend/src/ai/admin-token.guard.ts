import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { createHash, timingSafeEqual } from 'node:crypto';
import type { Request } from 'express';

const hash = (v: string) => createHash('sha256').update(v).digest();

@Injectable()
export class AdminTokenGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const expected = process.env.ADMIN_TOKEN;
    if (!expected) {
      throw new ServiceUnavailableException('ADMIN_TOKEN belum diatur di server.');
    }
    const req = context.switchToHttp().getRequest<Request>();
    const given = req.header('x-admin-token') ?? '';
    if (!timingSafeEqual(hash(given), hash(expected))) {
      throw new UnauthorizedException('Token admin salah atau belum diisi.');
    }
    return true;
  }
}
