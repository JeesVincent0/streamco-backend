import { type CookieOptions } from 'express';

const MINUTE = 1000 * 60;

/** Cookie lifetimes in milliseconds. */
export const COOKIE_MAX_AGE = {
  TEN_SECONDS: 1000 * 10,
  FIVE_MINUTES: MINUTE * 5,
  TEN_MINUTES: MINUTE * 10,
  SEVEN_DAYS: MINUTE * 60 * 24 * 7,
} as const;

/** Path of cookies that only the auth endpoints need. */
export const AUTH_COOKIE_PATH = '/api/auth';

/**
 * The options of every auth cookie. Use the same `path` to set and to clear a
 * cookie, or the browser keeps it. Leave `maxAge` out when clearing.
 */
export function authCookieOptions({
  path = '/',
  maxAge,
}: Pick<CookieOptions, 'path' | 'maxAge'> = {}): CookieOptions {
  return {
    httpOnly: true,
    // Browsers drop secure cookies on plain http, so only in production.
    // Read on every call: ConfigModule loads .env after this file is imported.
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path,
    ...(maxAge !== undefined && { maxAge }),
  };
}
