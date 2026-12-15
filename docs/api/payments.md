# Payments module

Wallet top-ups. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose |
| --- | --- | --- |
| POST | [`/api/payments/top-up`](#post-apipaymentstop-up) | Create a wallet top-up |

> **Work in progress.** This endpoint only saves a `PENDING` payment. It does not contact Razorpay or Stripe, does not return a gateway order, and does not add money to a wallet. There is no endpoint yet to confirm a payment or read a balance.

---

## POST /api/payments/top-up

Creates a pending payment for the signed-in user.

**Guards:** `AccessTokenGuard`, `ActiveUserGuard`, `ScopeGuard`. **Scope:** `USER:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `amount` | number | Yes | In **paisa**, a whole number, 1 or more |
| `paymentGateway` | string | Yes | `RAZORPAY` `STRIPE` |

1 rupee is 100 paisa, so ₹500 is `50000`:

```ts
const amount = Math.round(rupees * 100);
```

```json
{ "amount": 50000, "paymentGateway": "RAZORPAY" }
```

**201**

```json
{
  "status": "success",
  "message": "Wallet top-up created successfully",
  "data": {
    "id": "e84b1f60-27ac-4c9d-8d35-b0a6f2c71e49",
    "amount": 50000,
    "paymentGateway": "RAZORPAY",
    "status": "PENDING",
    "createdAt": "2026-01-15T10:00:00.000Z"
  }
}
```

| Status | Message or code |
| --- | --- |
| 400 | Validation messages, such as `amount must be an integer number` |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` |

Every call creates a new payment, so disable the button while the request is running.

---

## Code map

| Part | Location |
| --- | --- |
| Endpoint | [payment.controller.ts](../../src/modules/payments/presentation/controllers/payment.controller.ts) |
| DTO | [create-payment.dto.ts](../../src/modules/payments/presentation/dto/create-payment.dto.ts) |
| Use case | [create-payment.usecase.ts](../../src/modules/payments/application/usecase/create-payment.usecase.ts) |
| Gateways | [payment-gateway.enum.ts](../../src/modules/payments/domain/enums/payment-gateway.enum.ts) |
| Amount rules | [amount.vo.ts](../../src/modules/payments/domain/value-objects/amount.vo.ts) |
