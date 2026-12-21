import 'dotenv/config';

const secret = process.env.JWT_SECRET;
if (!secret) {
  throw new Error('JWT_SECRET belum diset di environment');
}

export const JWT_SECRET: string = secret;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';