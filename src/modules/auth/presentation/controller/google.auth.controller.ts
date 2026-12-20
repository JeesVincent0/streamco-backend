import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Req,
  Res,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Response } from 'express';

import { RequestWithGoogle } from '../interfaces/request-with-google.interface';
import { AUTH_REDIRECT_MAP } from '../config';
import { GoogleAuthExceptionFilter } from '../filters';
import { GoogleAuthGuard, GoogleCallbackGuard } from '../../infrastructure';
import {
  GOOGLE_AUTH_USE_CASE_TOKEN,
  type IGoogleAuthUseCase,
} from '../../application';
import { COOKIE_MAX_AGE, authCookieOptions } from '@/shared/cookies';

@Controller('auth')
@UseFilters(GoogleAuthExceptionFilter)
export class GoogleAuthController {
  constructor(
    @Inject(GOOGLE_AUTH_USE_CASE_TOKEN)
    private readonly _googleAuthSignupUseCase: IGoogleAuthUseCase,

    private readonly _configService: ConfigService,
  ) {}

  @Get('/google')
  @UseGuards(GoogleAuthGuard)
  async googleAuth() {}

  @Get('/google/callback')
  @UseGuards(GoogleCallbackGuard)
  @HttpCode(HttpStatus.CREATED)
  async googleCallBack(
    @Req() req: RequestWithGoogle,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { accessToken, refreshToken, role } =
      await this._googleAuthSignupUseCase.execute({
        googleId: req.user.googleId,
        email: req.user.email,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        displayName: req.user.displayName,
        avatarUrl: req.user?.avatarUrl,
        intent: req.user?.intent,
        role: req.user?.role,
      });

    res.cookie(
      'accessToken',
      accessToken,
      authCookieOptions({ maxAge: COOKIE_MAX_AGE.FIVE_MINUTES }),
    );
    res.cookie(
      'refreshToken',
      refreshToken,
      authCookieOptions({ maxAge: COOKIE_MAX_AGE.SEVEN_DAYS }),
    );

    const frontendBaseUrl =
      this._configService.getOrThrow<string>('FRONTEND_BASE_URL');
    const redirectPath = AUTH_REDIRECT_MAP[role];

    return res.redirect(`${frontendBaseUrl}${redirectPath}`);
  }
}
