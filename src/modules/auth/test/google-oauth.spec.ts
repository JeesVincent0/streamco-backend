import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import { Server } from 'node:http';
import request from 'supertest';
import { LOGGER_TOKEN } from '@/shared/logger';
import { UserRole } from '@/modules/user/domain';
import { BadRequestError } from '@/shared/errors';
import { GOOGLE_AUTH_USE_CASE_TOKEN } from '../application';
import { GoogleAuthController } from '../presentation/controller/google.auth.controller';
import { GoogleAuthGuard, GoogleCallbackGuard } from '../infrastructure/guards';
import { GoogleStrategy } from '../infrastructure/strategies';

const FRONTEND = 'http://frontend.test';
const LOGIN_PAGE = `${FRONTEND}/login?error=google_login_failed`;
const START = '/api/auth/google';
const CALLBACK = '/api/auth/google/callback';

const SETTINGS: Record<string, string> = {
  FRONTEND_BASE_URL: FRONTEND,
  GOOGLE_CLIENT_ID: 'client-id',
  GOOGLE_CLIENT_SECRET: 'client-secret',
  GOOGLE_REDIRECTION_URL: `http://api.test${CALLBACK}`,
};

// What the browser client sends: btoa(JSON.stringify({ intent, role }))
const clientState = (value: unknown) =>
  Buffer.from(JSON.stringify(value)).toString('base64');

type TokenCallback = (
  error: Error | null,
  accessToken?: string,
  refreshToken?: string,
  params?: object,
) => void;

describe('Google login', () => {
  let app: INestApplication<Server>;
  const execute = jest.fn<(input: unknown) => Promise<unknown>>();
  const exchangeCode =
    jest.fn<(code: string, params: object, done: TokenCallback) => void>();

  beforeEach(async () => {
    jest.resetAllMocks();
    execute.mockResolvedValue({
      accessToken: 'access',
      refreshToken: 'refresh',
      role: UserRole.USER,
    });
    exchangeCode.mockImplementation((_code, _params, done) =>
      done(null, 'google-token', undefined, {}),
    );

    const config = {
      get: (name: string) => SETTINGS[name],
      getOrThrow: (name: string) => SETTINGS[name],
    };
    const moduleRef = await Test.createTestingModule({
      controllers: [GoogleAuthController],
      providers: [
        GoogleStrategy,
        GoogleAuthGuard,
        GoogleCallbackGuard,
        { provide: ConfigService, useValue: config },
        { provide: LOGGER_TOKEN, useValue: { warn: jest.fn() } },
        { provide: GOOGLE_AUTH_USE_CASE_TOKEN, useValue: { execute } },
      ],
    }).compile();

    // The real Passport strategy, with only its calls to Google replaced.
    const strategy = moduleRef.get<{ _oauth2: object }>(GoogleStrategy);
    Object.assign(strategy._oauth2, { getOAuthAccessToken: exchangeCode });
    Object.assign(strategy, {
      userProfile: (_token: string, done: (e: null, p: object) => void) =>
        done(null, {
          id: 'google-1',
          displayName: 'Anna',
          emails: [{ value: 'anna@example.com' }],
        }),
    });

    app = moduleRef.createNestApplication();
    app.use(cookieParser());
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(() => app.close());

  const start = async () => {
    const response = await request(app.getHttpServer())
      .get(START)
      .query({ state: clientState({ intent: 'signup', role: 'ADVERTISER' }) });
    const setCookie = response.get('Set-Cookie')?.[0] ?? '';
    return {
      setCookie,
      cookie: setCookie.split(';')[0],
      state: new URL(response.headers.location).searchParams.get('state') ?? '',
    };
  };

  const callback = (query: object, cookie?: string) => {
    const call = request(app.getHttpServer()).get(CALLBACK).query(query);
    return cookie ? call.set('Cookie', cookie) : call;
  };

  const expectRejected = (response: request.Response) => {
    expect(response.status).toBe(302);
    expect(response.headers.location).toBe(LOGIN_PAGE);
    expect(exchangeCode).not.toHaveBeenCalled();
    expect(execute).not.toHaveBeenCalled();
    expect(String(response.get('Set-Cookie'))).not.toContain('accessToken');
  };

  it('sends Google the nonce from the cookie with the role and intent', async () => {
    const { cookie, setCookie, state } = await start();

    const decoded = JSON.parse(
      Buffer.from(state, 'base64url').toString(),
    ) as Record<string, string>;
    expect(decoded).toMatchObject({ intent: 'signup', role: 'ADVERTISER' });
    expect(decoded.nonce.length).toBeGreaterThanOrEqual(43);
    expect(cookie).toBe(`googleOAuthNonce=${decoded.nonce}`);
    expect(setCookie).toContain('HttpOnly');
    expect(setCookie).toContain('SameSite=Lax');
    expect(setCookie).toContain('Path=/api/auth');
    expect(setCookie).toContain('Max-Age=600');
  });

  it('uses a new nonce for every login', async () => {
    expect((await start()).cookie).not.toBe((await start()).cookie);
  });

  it.each([
    ['missing', undefined],
    ['not base64 JSON', 'hello'],
    ['with an unknown role', clientState({ intent: 'login', role: 'ADMIN' })],
    ['without an intent', clientState({ role: 'USER' })],
  ])('does not start with a state that is %s', async (_name, state) => {
    const response = await request(app.getHttpServer())
      .get(START)
      .query(state ? { state } : {});
    expectRejected(response);
  });

  it('does not exchange a code on the start route', async () => {
    const state = clientState({ intent: 'login', role: 'USER' });
    expectRejected(
      await request(app.getHttpServer()).get(START).query({ state, code: 'c' }),
    );
  });

  it('signs in and clears the nonce when it matches', async () => {
    const { state, cookie } = await start();

    const response = await callback({ state, code: 'code-1' }, cookie);

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe(`${FRONTEND}/home`);
    expect(exchangeCode).toHaveBeenCalledTimes(1);
    expect(execute).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'anna@example.com',
        intent: 'signup',
        role: 'ADVERTISER',
      }),
    );
    const cookies = response.get('Set-Cookie') ?? [];
    expect(cookies.some((c) => c.startsWith('accessToken=access'))).toBe(true);
    expect(cookies.some((c) => c.startsWith('refreshToken=refresh'))).toBe(
      true,
    );
    expect(
      cookies.some((c) =>
        /^googleOAuthNonce=;.*Expires=Thu, 01 Jan 1970/.test(c),
      ),
    ).toBe(true);
  });

  it('rejects a callback without the nonce cookie', async () => {
    const { state } = await start();
    expectRejected(await callback({ state, code: 'code-1' }));
  });

  it('rejects the state of another browser', async () => {
    const attacker = await start();
    const victim = await start();
    expectRejected(
      await callback({ state: attacker.state, code: 'code-1' }, victim.cookie),
    );
  });

  it('rejects a state without a nonce', async () => {
    const { cookie } = await start();
    const state = clientState({ intent: 'login', role: 'USER' });
    expectRejected(await callback({ state, code: 'code-1' }, cookie));
  });

  it('returns to the login page when the user cancels', async () => {
    const { state, cookie } = await start();
    expectRejected(await callback({ state, error: 'access_denied' }, cookie));
  });

  it('returns to the login page when the sign-in is refused', async () => {
    execute.mockRejectedValue(
      new BadRequestError('Your account is suspended.'),
    );
    const { state, cookie } = await start();

    const response = await callback({ state, code: 'code-1' }, cookie);

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe(LOGIN_PAGE);
  });
});
