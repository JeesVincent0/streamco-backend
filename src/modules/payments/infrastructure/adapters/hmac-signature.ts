import { createHmac, timingSafeEqual } from 'crypto';

/** HMAC-SHA256 of `payload` with `secret`, as lowercase hex. */
export function hmacSha256Hex(
  payload: string | Buffer,
  secret: string,
): string {
  return createHmac('sha256', secret).update(payload).digest('hex');
}

/** Compares in constant time, so the check can't be timed to guess it. */
export function isSameSignature(expected: string, received: string): boolean {
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(received, 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}
