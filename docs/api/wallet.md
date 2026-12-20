# Wallet module

The signed-in user's wallet balance and transaction history. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose |
| --- | --- | --- |
| GET | [`/api/wallet`](#get-apiwallet) | Read the wallet balance |
| GET | [`/api/wallet/transactions`](#get-apiwallettransactions) | List the money that moved in or out of the wallet |

Money is only added by a successful top-up in the [payments module](payments.md). There is no endpoint to spend or withdraw yet.

---

## GET /api/wallet

Returns the balance of the signed-in user.

**Guards:** `AccessTokenGuard`, `ActiveUserGuard`, `ScopeGuard`. **Scope:** `USER:READ`.

No body or query.

**200**

```json
{
  "status": "success",
  "message": "Wallet fetched successfully",
  "data": {
    "balance": 50000,
    "currency": "INR",
    "updatedAt": "2026-01-15T10:01:12.000Z"
  }
}
```

- `balance` is in **paisa**. Show it as rupees with `balance / 100`.
- A user who has never topped up gets `"balance": 0` and `"updatedAt": null`. The wallet is created by the first successful top-up.

| Status | Message or code |
| --- | --- |
| 401 | `Missing Token` or `Invalid token` |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` |

---

## GET /api/wallet/transactions

Lists the money that moved in or out of the signed-in user's wallet, newest first. It is read from the [ledger](ledger.md). The user comes from the access token, so there is no user ID to send.

**Guards:** `AccessTokenGuard`, `ActiveUserGuard`, `ScopeGuard`. **Scope:** `USER:READ`.

| Query | Type | Required | Rules |
| --- | --- | --- | --- |
| `page` | number | No | Whole number, 1 to 1000000. Default `1` |
| `limit` | number | No | Whole number, 1 to 100. Default `10` |
| `sortBy` | string | No | `createdAt` `amount`. Default `createdAt` |
| `order` | string | No | `asc` `desc`. Default `desc` |
| `direction` | string | No | `CREDIT` (money in) `DEBIT` (money out). Leave out or send empty for both |
| `type` | string | No | `WALLET_TOP_UP`. Leave out or send empty for all |

```
GET /api/wallet/transactions?page=1&limit=10&direction=CREDIT
```

**200**

```json
{
  "status": "success",
  "message": "Wallet transactions fetched successfully",
  "data": {
    "transactions": [
      {
        "id": "5d0c9a4e-3b1f-4f7a-9c55-2e8f0a6b7d13:2",
        "type": "WALLET_TOP_UP",
        "direction": "CREDIT",
        "amount": 50000,
        "currency": "INR",
        "description": "Wallet top-up",
        "reference": {
          "type": "PAYMENT",
          "id": "e84b1f60-27ac-4c9d-8d35-b0a6f2c71e49"
        },
        "createdAt": "2026-01-15T10:01:12.000Z"
      }
    ],
    "pagination": { "page": 1, "limit": 10, "totalPages": 1 }
  }
}
```

- `amount` is in **paisa** and always positive. Use `direction` to show `+` or `-`.
- `reference` says what caused the movement. For a top-up, `id` is the payment ID from [`POST /api/payments/top-up`](payments.md#post-apipaymentstop-up).
- `description` can be `null`.
- Only finished movements are listed. `PENDING` and `CANCELLED` payments never moved money, so they are not here.
- Top-ups made before the ledger existed are not listed, although they are in the balance.
- No transactions, or a page past the end, gives an empty `transactions` array, not an error.

| Status | Message or code |
| --- | --- |
| 400 | Validation messages, such as `limit must not be greater than 100` |
| 401 | `Missing Token` or `Invalid token` |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` |

---

## How the balance is kept safe

The balance changes only through one atomic MongoDB update in `WalletRepositoryMongooseImpl.creditOnce`. That update adds the amount **and** stores the payment ID in `creditedPaymentIds`, and it only matches when the payment ID is not in that list yet. So the same payment can't be added twice, even when verify, a webhook and the expiry job run at the same time.

---

## Code map

| Part | Location |
| --- | --- |
| Endpoints | [wallet.controller.ts](../../src/modules/wallet/presentation/controllers/wallet.controller.ts) |
| DTO | [get-wallet-transactions.dto.ts](../../src/modules/wallet/presentation/dto/get-wallet-transactions.dto.ts) |
| Use cases | [get-wallet.usecase.ts](../../src/modules/wallet/application/usecase/get-wallet.usecase.ts), [get-wallet-transactions.usecase.ts](../../src/modules/wallet/application/usecase/get-wallet-transactions.usecase.ts) |
| Credit once | [wallet.repository.ts](../../src/modules/wallet/infrastructure/repository/wallet.repository.ts) |
| Port used by payments | [wallet-credit.adapter.ts](../../src/modules/wallet/infrastructure/adapters/wallet-credit.adapter.ts) |
| Schema | [wallet.schema.ts](../../src/modules/wallet/infrastructure/schema/wallet.schema.ts) |
