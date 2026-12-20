import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request, Response } from 'express';
import { BadRequestError } from '@/shared/errors';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import {
  AUTH_COOKIE_PATH,
  authCookieOptions,
  COOKIE_MAX_AGE,
} from '@/shared/cookies';
import {
  createGoogleState,
  GOOGLE_NONCE_COOKIE,
  parseGoogleState,
} from '../oauth';

/** Starts a Google login and ties it to this browser with a nonce cookie. */
@Injectable()
export class GoogleAuthGuard extends AuthGuard('google') {
  getAuthenticateOptions(context: ExecutionContext) {
    const http = context.switchToHttp();
    const { query } = http.getRequest<Request>();

    // Passport exchanges a `code` on any route. Only the callback may do that.
    if (query.code !== undefined) {
      throw new BadRequestError(ERROR_MESSAGES.INVALID_GOOGLE_STATE);
    }

    const { nonce, state } = createGoogleState(parseGoogleState(query.state));

    // No `domain`: the browser returns it only to the host that started the
    // login, so GOOGLE_REDIRECTION_URL must use that same host.
    http.getResponse<Response>().cookie(
      GOOGLE_NONCE_COOKIE,
      nonce,
      authCookieOptions({
        path: AUTH_COOKIE_PATH,
        maxAge: COOKIE_MAX_AGE.TEN_MINUTES,
      }),
    );

    return { state, prompt: 'select_account' };
  }
}
