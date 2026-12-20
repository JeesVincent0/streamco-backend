import { describe, expect, it } from '@jest/globals';
import { validateEnv } from '../config';

describe('validateEnv', () => {
  it('uses the local defaults in development', () => {
    expect(validateEnv({ PORT: '3001', MONGODB_URI: '' })).toEqual({
      PORT: '3001',
      FRONTEND_BASE_URL: 'http://localhost:3000',
      MONGODB_URI: 'mongodb://localhost:27017/streamco',
    });
  });

  it.each(['FRONTEND_BASE_URL', 'MONGODB_URI'])(
    'fails in production without %s',
    (name) => {
      const env: Record<string, unknown> = {
        NODE_ENV: 'production',
        FRONTEND_BASE_URL: 'https://app.example.com',
        MONGODB_URI: 'mongodb://db.example.com/streamco',
      };
      delete env[name];

      expect(() => validateEnv(env)).toThrow(
        `Missing required environment variables: ${name}`,
      );
    },
  );

  it('drops a trailing slash from the frontend URL', () => {
    expect(
      validateEnv({ FRONTEND_BASE_URL: 'https://app.example.com/' }),
    ).toMatchObject({ FRONTEND_BASE_URL: 'https://app.example.com' });
  });

  it('rejects a frontend URL without http(s)', () => {
    expect(() => validateEnv({ FRONTEND_BASE_URL: 'app.example.com' })).toThrow(
      'FRONTEND_BASE_URL',
    );
  });
});
