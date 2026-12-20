export const LEDGER_ACCOUNT_REPOSITORY_TOKEN = Symbol('ILedgerAccountRepo');
export const LEDGER_TRANSACTION_REPOSITORY_TOKEN = Symbol(
  'ILedgerTransactionRepo',
);
export const LEDGER_ENTRY_REPOSITORY_TOKEN = Symbol('ILedgerEntryRepo');

/** Exported: other modules record money movements through this. */
export const POST_LEDGER_TRANSACTION_USE_CASE_TOKEN = Symbol(
  'IPostLedgerTransactionUsecase',
);
/** Exported: read an account's balance from its entries. */
export const GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN = Symbol(
  'IGetLedgerAccountBalanceUsecase',
);
export const ENSURE_SYSTEM_LEDGER_ACCOUNTS_USE_CASE_TOKEN = Symbol(
  'IEnsureSystemLedgerAccountsUsecase',
);
export const RECORD_WALLET_TOP_UP_USE_CASE_TOKEN = Symbol(
  'IRecordWalletTopUpUsecase',
);
/** Exported: list an account's entries, page by page. */
export const GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN = Symbol(
  'IGetLedgerAccountStatementUsecase',
);
