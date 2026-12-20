import { randomBytes, timingSafeEqual } from 'node:crypto';
import { BadRequestError } from '@/shared/errors';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';

/** Holds the nonce of a Google login that is in progress. */
export const GOOGLE_NONCE_COOKIE = 'googleOAuthNonce';

/** What the client asks for when it starts a Google login. */
export interface GoogleLoginRequest {
  intent: 'signup' | 'login';
  role: 'USER' | 'ADVERTISER';
}

/** Reads a base64 (or base64url) JSON state. Throws when it is not valid. */
export function parseGoogleState(
  state: unknown,
): GoogleLoginRequest & { nonce?: string } {
  const { intent, role, nonce } = decode(state);

  if (
    (intent !== 'signup' && intent !== 'login') ||
    (role !== 'USER' && role !== 'ADVERTISER')
  ) {
    throw new BadRequestError(ERROR_MESSAGES.INVALID_GOOGLE_STATE);
  }

  return { intent, role, ...(typeof nonce === 'string' && { nonce }) };
}

/** Creates the nonce for the cookie and the state that Google sends back. */
export function createGoogleState({ intent, role }: GoogleLoginRequest): {
  nonce: string;
  state: string;
} {
  const nonce = randomBytes(32).toString('base64url');
  const state = Buffer.from(JSON.stringify({ nonce, intent, role })).toString(
    'base64url',
  );
  return { nonce, state };
}

/** Throws unless the state carries the nonce this browser got at the start. */
export function verifyGoogleState(state: unknown, cookieNonce: unknown): void {
  const { nonce } = parseGoogleState(state);

  if (
    !nonce ||
    typeof cookieNonce !== 'string' ||
    !isSameText(nonce, cookieNonce)
  ) {
    throw new BadRequestError(ERROR_MESSAGES.INVALID_GOOGLE_STATE);
  }
}

function decode(state: unknown): Record<string, unknown> {
  if (typeof state !== 'string') return {};

  try {
    const value: unknown = JSON.parse(Buffer.from(state, 'base64').toString());
    return typeof value === 'object' && value !== null
      ? (value as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

function isSameText(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
