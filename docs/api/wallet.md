# Wallet module

The signed-in user's wallet balance. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose |
| --- | --- | --- |
| GET | [`/api/wallet`](#get-apiwallet) | Read the wallet balance |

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

## How the balance is kept safe

The balance changes only through one atomic MongoDB update in `WalletRepositoryMongooseImpl.creditOnce`. That update adds the amount **and** stores the payment ID in `creditedPaymentIds`, and it only matches when the payment ID is not in that list yet. So the same payment can't be added twice, even when verify, a webhook and the expiry job run at the same time.

---

## Code map

| Part | Location |
| --- | --- |
| Endpoint | [wallet.controller.ts](../../src/modules/wallet/presentation/controllers/wallet.controller.ts) |
| Use case | [get-wallet.usecase.ts](../../src/modules/wallet/application/usecase/get-wallet.usecase.ts) |
| Credit once | [wallet.repository.ts](../../src/modules/wallet/infrastructure/repository/wallet.repository.ts) |
| Port used by payments | [wallet-credit.adapter.ts](../../src/modules/wallet/infrastructure/adapters/wallet-credit.adapter.ts) |
| Schema | [wallet.schema.ts](../../src/modules/wallet/infrastructure/schema/wallet.schema.ts) |
