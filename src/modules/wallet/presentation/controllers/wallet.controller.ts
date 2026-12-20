import {
  Req,
  Get,
  Query,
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
import type {
  IGetWalletUsecase,
  IGetWalletTransactionsUsecase,
} from '../../application/ports';
import { GetWalletTransactionsDto } from '../dto';
import { SUCCESS_MESSAGE } from '@/shared/constants/success-messages';
import {
  GET_WALLET_USE_CASE_TOKEN,
  GET_WALLET_TRANSACTIONS_USE_CASE_TOKEN,
} from '../../application/tokens';
import { ActiveUserGuard } from '@/shared/infrastructure/guards/active-user.guard';

@Controller(ROUTES.WALLET.ROOT)
@UseGuards(AccessTokenGuard, ActiveUserGuard, ScopeGuard)
export class WalletController {
  constructor(
    @Inject(GET_WALLET_USE_CASE_TOKEN)
    private readonly _getWalletUsecase: IGetWalletUsecase,
    @Inject(GET_WALLET_TRANSACTIONS_USE_CASE_TOKEN)
    private readonly _getWalletTransactionsUsecase: IGetWalletTransactionsUsecase,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @Scopes(SCOPE.USER_READ)
  @ResponseMessage(SUCCESS_MESSAGE.WALLET_FETCHED_SUCCESSFULLY)
  async getWallet(@Req() req: RequestWithUserInterface) {
    return await this._getWalletUsecase.execute({ userId: req.user.sub });
  }

  @Get(ROUTES.WALLET.TRANSACTIONS)
  @HttpCode(HttpStatus.OK)
  @Scopes(SCOPE.USER_READ)
  @ResponseMessage(SUCCESS_MESSAGE.WALLET_TRANSACTIONS_FETCHED_SUCCESSFULLY)
  async getWalletTransactions(
    @Req() req: RequestWithUserInterface,
    @Query() query: GetWalletTransactionsDto,
  ) {
    return await this._getWalletTransactionsUsecase.execute({
      userId: req.user.sub,
      page: query.page,
      limit: query.limit,
      sortBy: query.sortBy,
      order: query.order,
      direction: query.direction,
      type: query.type,
    });
  }
}
