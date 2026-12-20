import { afterEach, describe, expect, it } from '@jest/globals';
import {
  AUTH_COOKIE_PATH,
  authCookieOptions,
  COOKIE_MAX_AGE,
} from '../cookies';

describe('authCookieOptions', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
  });

  it('is secure in production', () => {
    process.env.NODE_ENV = 'production';
    expect(authCookieOptions().secure).toBe(true);
  });

  it('is not secure in development, so plain http works', () => {
    process.env.NODE_ENV = 'development';
    expect(authCookieOptions().secure).toBe(false);
  });

  it('always sets httpOnly, sameSite and a default path', () => {
    expect(authCookieOptions()).toEqual({
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/',
    });
  });

  it('uses the given path and lifetime', () => {
    expect(
      authCookieOptions({
        path: AUTH_COOKIE_PATH,
        maxAge: COOKIE_MAX_AGE.FIVE_MINUTES,
      }),
    ).toMatchObject({ path: '/api/auth', maxAge: 300000 });
  });
});
