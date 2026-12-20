# Ledger module

The ledger records every movement of money in Streamco. It has **no HTTP endpoints**: other modules call it from inside the server. Users see their own wallet entries through [`GET /api/wallet/transactions`](wallet.md#get-apiwallettransactions). Shared rules are in the [API overview](README.md).

## The three parts

| Part | Collection | What it is |
| --- | --- | --- |
| Ledger account | `ledger_accounts` | A place money is held, such as Razorpay or Streamco's commission |
| Ledger transaction | `ledger_transactions` | One movement of money, such as a wallet top-up |
| Ledger entry | `ledger_entries` | One line inside a transaction: one account, one direction, one amount |

Every transaction has two or more entries, and its **total debits must equal its total credits**. Entries are only ever added, never changed or deleted.

Streamco uses one simple rule everywhere:

| Direction | Meaning |
| --- | --- |
| `DEBIT` | Money goes **out** of the account |
| `CREDIT` | Money comes **into** the account |

An account's balance is not stored. It is `total credits - total debits` of its entries in `POSTED` transactions, so it can always be rebuilt and checked. A gateway account has a negative balance: it shows how much money came in from outside.

All amounts are in **paisa** (₹500 is `50000`), and the currency is `INR`.

## Example: a ₹500 top-up through Razorpay

Every successful top-up is written like this (see [payments](payments.md#the-flow)).

| Transaction | Account | Direction | Amount |
| --- | --- | --- | --- |
| T1 | `PLATFORM:RAZORPAY` | `DEBIT` | 50000 |
| T1 | the user's wallet account | `CREDIT` | 50000 |

## Shared accounts

There is exactly one of each in the platform.

| Code | Type | Name |
| --- | --- | --- |
| `PLATFORM:RAZORPAY` | `PLATFORM_GATEWAY` | Razorpay gateway |
| `PLATFORM:STRIPE` | `PLATFORM_GATEWAY` | Stripe gateway |
| `PLATFORM:COMMISSION` | `PLATFORM_REVENUE` | Streamco commission |

**Created at startup.** When the app starts, `SystemLedgerAccountsBootstrap` checks each one:

- missing: it is created;
- already in the database: it is skipped and not changed.

Each check is one atomic database step on the unique `code`, so two servers starting at the same time still make only one of each. If the check fails (for example the database is down), the app stops starting, because money can't be recorded without these accounts.

To add a shared account, add one line to [system-ledger-accounts.ts](../../src/modules/ledger/domain/constants/system-ledger-accounts.ts). It is created on the next startup.

## Personal accounts

| Code | Type | Owner | Created |
| --- | --- | --- | --- |
| `USER:<userId>:WALLET` | `USER_WALLET` | `ownerType: USER`, `ownerId: <userId>` | The first time money moves for that user (their first successful top-up), with the same atomic "create if missing" step |

They are not created at signup, so users who signed up before the ledger existed also get one. Reserved-money and channel accounts are not built yet.

Top-ups made before the ledger existed are not in it, so for those users the ledger balance is lower than the wallet balance.

## Top-ups

`CompletePaymentUsecase` in payments calls `IWalletTopUpLedgerPort.recordTopUp({ paymentId, userId, amount, gateway })`. The ledger's `WalletTopUpLedgerAdapter` implements it: it picks the gateway account, and `RecordWalletTopUpUsecase` creates the user's wallet account if needed and posts the transaction with the key `wallet-top-up:<paymentId>`.

## Using the ledger from another module

Import `LedgerModule` and inject `POST_LEDGER_TRANSACTION_USE_CASE_TOKEN`:

```ts
await this._postLedgerTransaction.execute({
  type: LedgerTransactionType.WALLET_TOP_UP,
  idempotencyKey: `wallet-top-up:${payment.id}`,
  reference: { type: 'PAYMENT', id: payment.id },
  entries: [
    { accountCode: SYSTEM_LEDGER_ACCOUNT_CODE.RAZORPAY, direction: LedgerEntryDirection.DEBIT, amount: 50000 },
    { accountCode: '<the user wallet account code>', direction: LedgerEntryDirection.CREDIT, amount: 50000 },
  ],
});
```

Returns `{ transactionId, status: 'POSTED', totalAmount, alreadyPosted }`.

**Idempotency key:** use one key per real-world event. Posting the same key again is safe:

| Situation | Result |
| --- | --- |
| Key is new | Recorded, `alreadyPosted: false` |
| Key already `POSTED` | Nothing written, `alreadyPosted: true` |
| Key saved but not finished (the server crashed halfway) | The missing entries are added and it becomes `POSTED` |
| Key used before for a different type, reference or amount | Error |

**How it writes without MongoDB transactions:** it saves the transaction as `PENDING`, then the entries with fixed IDs (`<transactionId>:1`, `:2`, ...), then marks it `POSTED`. A repeat never creates duplicates, and balances only count `POSTED` transactions.

Read a balance with `GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN`: `execute({ accountCode })` returns `{ accountCode, accountName, currency, totalDebits, totalCredits, balance }`.

List an account's entries with `GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN`: `execute({ accountCode, page, limit, sortBy, order, direction?, type? })` returns `{ lines, pagination }`. Only `POSTED` transactions are included, and an account that does not exist yet gives an empty list.

## Errors

The ledger is only called by server code, so a broken rule is a bug. It throws `LedgerRuleError`, which reaches the client as a 500.

| Message |
| --- |
| `Ledger amount must be a positive whole number in paisa` |
| `A ledger transaction needs at least two entries` |
| `Ledger transaction is not balanced: total debits must equal total credits` |
| `Ledger account not found: <codes>` |
| `This idempotency key was already used for a different ledger transaction` |

## Code map

| Part | Location |
| --- | --- |
| Rules (balance check, entry IDs) | [ledger-transaction.entity.ts](../../src/modules/ledger/domain/entity/ledger-transaction.entity.ts) |
| Shared account list | [system-ledger-accounts.ts](../../src/modules/ledger/domain/constants/system-ledger-accounts.ts) |
| Use cases | [usecase/](../../src/modules/ledger/application/usecase) |
| Top-up recording | [record-wallet-top-up.usecase.ts](../../src/modules/ledger/application/usecase/record-wallet-top-up.usecase.ts), [wallet-top-up-ledger.adapter.ts](../../src/modules/ledger/infrastructure/adapters/wallet-top-up-ledger.adapter.ts) |
| Startup setup | [system-ledger-accounts.bootstrap.ts](../../src/modules/ledger/infrastructure/bootstrap/system-ledger-accounts.bootstrap.ts) |
| Repositories | [repository/](../../src/modules/ledger/infrastructure/repository) |
| Schemas | [schema/](../../src/modules/ledger/infrastructure/schema) |
| Tests | [test/](../../src/modules/ledger/test) |
