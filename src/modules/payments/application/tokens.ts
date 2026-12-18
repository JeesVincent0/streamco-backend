export const PAYMENT_REPOSITORY_TOKEN = Symbol('IPaymentRepo');
export const CREATE_PAYMENT_USE_CASE_TOKEN = Symbol('ICreatePaymentUsecase');
export const VERIFY_PAYMENT_USE_CASE_TOKEN = Symbol('IVerifyPaymentUsecase');
export const EXPIRE_PAYMENT_USE_CASE_TOKEN = Symbol('IExpirePaymentUsecase');
export const COMPLETE_PAYMENT_USE_CASE_TOKEN = Symbol(
  'ICompletePaymentUsecase',
);
export const HANDLE_PAYMENT_WEBHOOK_USE_CASE_TOKEN = Symbol(
  'IHandlePaymentWebhookUsecase',
);
export const GET_TRANSACTION_HISTORY_USE_CASE_TOKEN = Symbol(
  'IGetTransactionHistoryUsecase',
);

export const PAYMENT_GATEWAY_RESOLVER_TOKEN = Symbol('IPaymentGatewayResolver');
export const PAYMENT_EXPIRY_QUEUE_TOKEN = Symbol('IPaymentExpiryQueue');

/** Implemented and exported by the wallet module. */
export const WALLET_CREDIT_PORT_TOKEN = Symbol('IWalletCreditPort');

/** Implemented and exported by the ledger module. */
export const WALLET_TOP_UP_LEDGER_PORT_TOKEN = Symbol('IWalletTopUpLedgerPort');
