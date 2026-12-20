import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request, Response } from 'express';
import { BadRequestError } from '@/shared/errors';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import { AUTH_COOKIE_PATH, authCookieOptions } from '@/shared/cookies';
import { GOOGLE_NONCE_COOKIE, verifyGoogleState } from '../oauth';

/** Checks the nonce before Passport exchanges the code with Google. */
@Injectable()
export class GoogleCallbackGuard extends AuthGuard('google') {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const cookies = request.cookies as Record<string, unknown> | undefined;

    // One use only, whatever the result is.
    http
      .getResponse<Response>()
      .clearCookie(
        GOOGLE_NONCE_COOKIE,
        authCookieOptions({ path: AUTH_COOKIE_PATH }),
      );

    verifyGoogleState(request.query.state, cookies?.[GOOGLE_NONCE_COOKIE]);

    // No code: the user cancelled. Passport would restart the login instead.
    if (typeof request.query.code !== 'string') {
      throw new BadRequestError(ERROR_MESSAGES.GOOGLE_LOGIN_NOT_COMPLETED);
    }

    return (await super.canActivate(context)) as boolean;
  }
}
