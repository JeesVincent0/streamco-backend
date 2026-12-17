import { ConfigService } from '@nestjs/config';

/** Reads a setting and fails with a clear message when it is missing. */
export function requireConfig(config: ConfigService, key: string): string {
  const value = config.get<string>(key);
  if (!value) {
    throw new Error(`Missing environment variable ${key}`);
  }
  return value;
}
