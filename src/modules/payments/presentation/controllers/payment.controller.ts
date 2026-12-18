import {
  Req,
  Get,
  Post,
  Body,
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

import {
  VERIFY_PAYMENT_USE_CASE_TOKEN,
  CREATE_PAYMENT_USE_CASE_TOKEN,
  GET_TRANSACTION_HISTORY_USE_CASE_TOKEN,
} from '../../application/tokens';

import type {
  IVerifyPaymentUsecase,
  ICreatePaymentUsecase,
  IGetTransactionHistoryUsecase,
} from '../../application/ports';

import { ROUTES } from '@/shared/constants/routes';
import { ResponseMessage } from '@/shared/decorators';
import { SCOPE } from '@/modules/auth-security/domain';
import {
  CreatePaymentDto,
  VerifyPaymentDto,
  GetTransactionHistoryDto,
} from '../dto';
import type { RequestWithUserInterface } from '@/shared/interfaces';
import { SUCCESS_MESSAGE } from '@/shared/constants/success-messages';
import { ActiveUserGuard } from '@/shared/infrastructure/guards/active-user.guard';

@Controller(ROUTES.PAYMENTS.ROOT)
@UseGuards(AccessTokenGuard, ActiveUserGuard, ScopeGuard)
export class PaymentController {
  constructor(
    @Inject(CREATE_PAYMENT_USE_CASE_TOKEN)
    private readonly _createPaymentUsecase: ICreatePaymentUsecase,
    @Inject(VERIFY_PAYMENT_USE_CASE_TOKEN)
    private readonly _verifyPaymentUsecase: IVerifyPaymentUsecase,
    @Inject(GET_TRANSACTION_HISTORY_USE_CASE_TOKEN)
    private readonly _getTransactionHistoryUsecase: IGetTransactionHistoryUsecase,
  ) {}

  @Get(ROUTES.PAYMENTS.HISTORY)
  @HttpCode(HttpStatus.OK)
  @Scopes(SCOPE.USER_READ)
  @ResponseMessage(SUCCESS_MESSAGE.TRANSACTION_HISTORY_FETCHED_SUCCESSFULLY)
  async getTransactionHistory(
    @Req() req: RequestWithUserInterface,
    @Query() query: GetTransactionHistoryDto,
  ) {
    return await this._getTransactionHistoryUsecase.execute({
      userId: req.user.sub,
      page: query.page,
      limit: query.limit,
      sortBy: query.sortBy,
      order: query.order,
      status: query.status,
      paymentGateway: query.paymentGateway,
    });
  }

  @Post(ROUTES.PAYMENTS.TOP_UP)
  @HttpCode(HttpStatus.CREATED)
  @Scopes(SCOPE.USER_WRITE)
  @ResponseMessage(SUCCESS_MESSAGE.WALLET_TOP_UP_CREATED_SUCCESSFULLY)
  async topUpWallet(
    @Req() req: RequestWithUserInterface,
    @Body() body: CreatePaymentDto,
  ) {
    return await this._createPaymentUsecase.execute({
      userId: req.user.sub,
      amount: body.amount,
      paymentGateway: body.paymentGateway,
    });
  }

  @Post(ROUTES.PAYMENTS.VERIFY)
  @HttpCode(HttpStatus.OK)
  @Scopes(SCOPE.USER_WRITE)
  @ResponseMessage(SUCCESS_MESSAGE.PAYMENT_STATUS_CHECKED_SUCCESSFULLY)
  async verifyPayment(
    @Req() req: RequestWithUserInterface,
    @Body() body: VerifyPaymentDto,
  ) {
    return await this._verifyPaymentUsecase.execute({
      userId: req.user.sub,
      paymentId: body.paymentId,
      razorpayPaymentId: body.razorpayPaymentId,
      razorpaySignature: body.razorpaySignature,
    });
  }
}
