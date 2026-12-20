/** Required in production. Elsewhere these local values are the default. */
const DEVELOPMENT_DEFAULTS = {
  FRONTEND_BASE_URL: 'http://localhost:3000',
  MONGODB_URI: 'mongodb://localhost:27017/streamco',
} as const;

type RequiredSetting = keyof typeof DEVELOPMENT_DEFAULTS;

const readSetting = (env: Record<string, unknown>, name: RequiredSetting) => {
  const value = env[name];
  return typeof value === 'string' ? value.trim() : '';
};

/** Checks the settings at startup. Errors name the variable, never its value. */
export function validateEnv(
  env: Record<string, unknown>,
): Record<string, unknown> {
  const names = Object.keys(DEVELOPMENT_DEFAULTS) as RequiredSetting[];
  const missing = names.filter((name) => !readSetting(env, name));

  if (env.NODE_ENV === 'production' && missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`,
    );
  }

  const valueOf = (name: RequiredSetting) =>
    readSetting(env, name) || DEVELOPMENT_DEFAULTS[name];

  // Paths are appended to it, so drop a trailing slash.
  const frontendBaseUrl = valueOf('FRONTEND_BASE_URL').replace(/\/+$/, '');
  if (
    !/^https?:\/\//i.test(frontendBaseUrl) ||
    !URL.canParse(frontendBaseUrl)
  ) {
    throw new Error('FRONTEND_BASE_URL must be a full http(s) URL');
  }

  return {
    ...env,
    FRONTEND_BASE_URL: frontendBaseUrl,
    MONGODB_URI: valueOf('MONGODB_URI'),
  };
}
