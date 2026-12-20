import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  Inject,
  Injectable,
} from '@nestjs/common';
import { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { type ILogger, LOGGER_TOKEN } from '@/shared/logger';
import { LOG_EVENTS } from '@/shared/constants/log-events.constants';
import { GOOGLE_LOGIN_FAILED_PATH } from '../config';

/**
 * The Google routes are opened as pages, so any failure goes back to the
 * frontend login page instead of showing JSON.
 */
@Catch()
@Injectable()
export class GoogleAuthExceptionFilter implements ExceptionFilter {
  constructor(
    private readonly _configService: ConfigService,
    @Inject(LOGGER_TOKEN) private readonly _logger: ILogger,
  ) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    this._logger.warn({
      event: LOG_EVENTS.GOOGLE_LOGIN_FAILED,
      context: 'GoogleAuthExceptionFilter',
      reason: exception instanceof Error ? exception.message : 'Unknown error',
    });

    const response = host.switchToHttp().getResponse<Response>();
    if (response.headersSent) return;

    const frontendBaseUrl =
      this._configService.getOrThrow<string>('FRONTEND_BASE_URL');
    response.redirect(`${frontendBaseUrl}${GOOGLE_LOGIN_FAILED_PATH}`);
  }
}
