import {
  Req,
  Get,
  Inject,
  HttpCode,
  UseGuards,
  Controller,
  HttpStatus,
} from '@nestjs/common';

import {
  Scopes,
  ScopeGuard,
  AccessTokenGuard,
} from '@/modules/auth-security/presentation';

import { ROUTES } from '@/shared/constants/routes';
import { ResponseMessage } from '@/shared/decorators';
import { SCOPE } from '@/modules/auth-security/domain';
import type { RequestWithUserInterface } from '@/shared/interfaces';
import type { IGetWalletUsecase } from '../../application/ports';
import { SUCCESS_MESSAGE } from '@/shared/constants/success-messages';
import { GET_WALLET_USE_CASE_TOKEN } from '../../application/tokens';
import { ActiveUserGuard } from '@/shared/infrastructure/guards/active-user.guard';

@Controller(ROUTES.WALLET.ROOT)
@UseGuards(AccessTokenGuard, ActiveUserGuard, ScopeGuard)
export class WalletController {
  constructor(
    @Inject(GET_WALLET_USE_CASE_TOKEN)
    private readonly _getWalletUsecase: IGetWalletUsecase,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @Scopes(SCOPE.USER_READ)
  @ResponseMessage(SUCCESS_MESSAGE.WALLET_FETCHED_SUCCESSFULLY)
  async getWallet(@Req() req: RequestWithUserInterface) {
    return await this._getWalletUsecase.execute({ userId: req.user.sub });
  }
}
