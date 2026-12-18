# Payments module

Wallet top-ups with Razorpay or Stripe, and the user's transaction history. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose |
| --- | --- | --- |
| POST | [`/api/payments/top-up`](#post-apipaymentstop-up) | Start a top-up and get the gateway order |
| POST | [`/api/payments/verify`](#post-apipaymentsverify) | Confirm the payment after checkout |
| GET | [`/api/payments/history`](#get-apipaymentshistory) | List the user's own transactions |
| POST | [`/api/payments/webhooks/razorpay`](#post-apipaymentswebhooksrazorpay) | Called by Razorpay |
| POST | [`/api/payments/webhooks/stripe`](#post-apipaymentswebhooksstripe) | Called by Stripe |

The balance is read with [`GET /api/wallet`](wallet.md#get-apiwallet).

## The flow

1. The frontend calls **top-up** with the amount and gateway.
2. The server saves a `PENDING` payment, creates a Razorpay order or a Stripe PaymentIntent, saves its ID, and adds a 30-minute expiry job to the queue.
3. The frontend opens the gateway's checkout with the data in `checkout`.
4. After checkout, the frontend calls **verify**. If the gateway confirms the payment, it is recorded in the [ledger](ledger.md), the wallet is credited, the payment becomes `SUCCESS`, and the expiry job is removed.
5. The gateway also calls our **webhook**. It is the backup when verify never arrives (closed tab, lost network).
6. If the payment is still `PENDING` after 30 minutes, the expiry job asks the gateway once more. Paid: credit it. Not paid: `CANCELLED`.

Verify, both webhooks and the expiry job all finish a payment through `CompletePaymentUsecase`, in this order:

1. **Ledger:** one `WALLET_TOP_UP` transaction, gateway account (`PLATFORM:RAZORPAY` or `PLATFORM:STRIPE`) debited, the user's `USER:<userId>:WALLET` account credited. Idempotency key `wallet-top-up:<paymentId>`.
2. **Wallet:** the balance goes up, keyed by the payment ID.
3. **Payment:** status becomes `SUCCESS`.
4. **Queue:** the expiry job is removed.

Every step is keyed by the payment ID, so a payment is never recorded or added twice, whichever of them runs first, or if they run together. If a step fails, the later steps don't run, the payment stays as it was, and the next call (a webhook retry or the expiry job) skips the finished steps and does the rest. If the ledger step fails, the wallet is not credited.

A `CANCELLED` payment can still become `SUCCESS` if a late webhook proves the money was taken.

## Payment status

| Status | Meaning |
| --- | --- |
| `PENDING` | Created, waiting for the user to pay |
| `SUCCESS` | Paid and added to the wallet |
| `CANCELLED` | Not paid within 30 minutes, or the gateway order could not be created |

## Environment

| Variable | Used for |
| --- | --- |
| `RAZORPAY_KEY_ID` | Razorpay API, and returned to the frontend for checkout |
| `RAZORPAY_KEY_SECRET` | Razorpay API and the checkout signature check |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay webhook signature check |
| `STRIPE_SECRET_KEY` | Stripe API |
| `STRIPE_PUBLISHABLE_KEY` | Returned to the frontend for Stripe.js |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signature check (`whsec_...`) |

Use test keys while developing. The app starts without them; a missing key fails only the request that needs it, with a 500.

---

## POST /api/payments/top-up

Starts a top-up for the signed-in user.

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

**201** (Razorpay)

```json
{
  "status": "success",
  "message": "Wallet top-up created successfully",
  "data": {
    "id": "e84b1f60-27ac-4c9d-8d35-b0a6f2c71e49",
    "amount": 50000,
    "currency": "INR",
    "paymentGateway": "RAZORPAY",
    "status": "PENDING",
    "gatewayOrderId": "order_Q1aBcDeFgHiJkL",
    "checkout": { "keyId": "rzp_test_xxxxxxxx" },
    "expiresAt": "2026-01-15T10:30:00.000Z",
    "createdAt": "2026-01-15T10:00:00.000Z"
  }
}
```

For Stripe, `gatewayOrderId` is the PaymentIntent ID (`pi_...`) and `checkout` is:

```json
{ "clientSecret": "pi_xxx_secret_xxx", "publishableKey": "pk_test_xxxxxxxx" }
```

| Status | Message or code |
| --- | --- |
| 400 | Validation messages, such as `amount must be an integer number` |
| 400 | `Could not start the payment, try again` (the gateway refused or was unreachable; the payment is saved as `CANCELLED`) |
| 401 | `Missing Token` or `Invalid token` |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` |

Every call creates a new payment, so disable the button while the request is running.

**Opening checkout, Razorpay:**

```ts
const { data } = await topUp({ amount, paymentGateway: 'RAZORPAY' });

new Razorpay({
  key: data.checkout.keyId,
  order_id: data.gatewayOrderId,
  amount: data.amount,
  currency: data.currency,
  handler: (res) =>
    verify({
      paymentId: data.id,
      razorpayPaymentId: res.razorpay_payment_id,
      razorpaySignature: res.razorpay_signature,
    }),
}).open();
```

**Opening checkout, Stripe:** load Stripe.js with `checkout.publishableKey`, mount the Payment Element with `checkout.clientSecret`, call `stripe.confirmPayment(...)`, then call verify with only `{ paymentId: data.id }`.

---

## POST /api/payments/verify

Confirms a payment right after checkout, so the user sees the result straight away.

**Guards:** `AccessTokenGuard`, `ActiveUserGuard`, `ScopeGuard`. **Scope:** `USER:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `paymentId` | string | Yes | UUID v4, the `id` from top-up |
| `razorpayPaymentId` | string | Razorpay only | `pay_` followed by letters and digits |
| `razorpaySignature` | string | Razorpay only | 64 lowercase hex characters |

- **Razorpay:** the server checks that `razorpaySignature` is HMAC-SHA256 of `order_id|razorpayPaymentId` with the key secret. No call to Razorpay.
- **Stripe:** send only `paymentId`. The server asks Stripe for the PaymentIntent status.

```json
{
  "paymentId": "e84b1f60-27ac-4c9d-8d35-b0a6f2c71e49",
  "razorpayPaymentId": "pay_Q1aBcDeFgHiJkM",
  "razorpaySignature": "3f1c0d7c2b9e4a8f6d5c1b0a9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d"
}
```

**200**

```json
{
  "status": "success",
  "message": "Payment status checked successfully",
  "data": {
    "id": "e84b1f60-27ac-4c9d-8d35-b0a6f2c71e49",
    "amount": 50000,
    "currency": "INR",
    "paymentGateway": "RAZORPAY",
    "status": "SUCCESS"
  }
}
```

Read `data.status`:

| `status` | Show the user |
| --- | --- |
| `SUCCESS` | Success, and refresh the balance |
| `PENDING` | "Payment processing, we'll update you." The webhook or the expiry job finishes it. Do not show a failure. |
| `CANCELLED` | The top-up expired |

Calling verify again for a `SUCCESS` payment is safe and returns the same result.

| Status | Message or code |
| --- | --- |
| 400 | Validation messages, such as `paymentId must be a UUID` |
| 400 | `Payment not found` (wrong ID, or the payment belongs to another user) |
| 400 | `Payment could not be verified` (bad or missing Razorpay signature) |
| 401 | `Missing Token` or `Invalid token` |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` |

---

## GET /api/payments/history

Lists the signed-in user's own wallet top-ups, newest first. The user comes from the access token, so there is no user ID to send.

**Guards:** `AccessTokenGuard`, `ActiveUserGuard`, `ScopeGuard`. **Scope:** `USER:READ`.

| Query | Type | Required | Rules |
| --- | --- | --- | --- |
| `page` | number | No | Whole number, 1 to 1000000. Default `1` |
| `limit` | number | No | Whole number, 1 to 100. Default `10` |
| `sortBy` | string | No | `createdAt` `amount`. Default `createdAt` |
| `order` | string | No | `asc` `desc`. Default `desc` |
| `status` | string | No | `PENDING` `SUCCESS` `CANCELLED`. Leave out or send empty for all |
| `paymentGateway` | string | No | `RAZORPAY` `STRIPE`. Leave out or send empty for all |

```
GET /api/payments/history?page=1&limit=10&status=SUCCESS
```

**200**

```json
{
  "status": "success",
  "message": "Transaction history fetched successfully",
  "data": {
    "transactions": [
      {
        "id": "e84b1f60-27ac-4c9d-8d35-b0a6f2c71e49",
        "amount": 50000,
        "currency": "INR",
        "paymentGateway": "RAZORPAY",
        "status": "SUCCESS",
        "gatewayPaymentId": "pay_Q1aBcDeFgHiJkM",
        "createdAt": "2026-01-15T10:00:00.000Z",
        "updatedAt": "2026-01-15T10:01:12.000Z"
      }
    ],
    "pagination": { "page": 1, "limit": 10, "totalPages": 1 }
  }
}
```

- `amount` is in **paisa**. Show it as rupees with `amount / 100`.
- `gatewayPaymentId` is `null` until the payment succeeds.
- All statuses are returned unless you filter. Only `SUCCESS` payments were added to the wallet.
- No transactions, or a page past the end, gives an empty `transactions` array, not an error.

| Status | Message or code |
| --- | --- |
| 400 | Validation messages, such as `limit must not be greater than 100` |
| 401 | `Missing Token` or `Invalid token` |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` |

---

## POST /api/payments/webhooks/razorpay

Called by Razorpay, not by the frontend. No login; the request is trusted only if the `X-Razorpay-Signature` header is HMAC-SHA256 of the raw body with `RAZORPAY_WEBHOOK_SECRET`.

Acts on `payment.captured` and `order.paid`. Other events return 200 and are ignored.

## POST /api/payments/webhooks/stripe

Called by Stripe. No login; the `Stripe-Signature` header is checked by the Stripe SDK with `STRIPE_WEBHOOK_SECRET`.

Acts on `payment_intent.succeeded`. Other events return 200 and are ignored.

**Both webhooks**

**200**

```json
{ "status": "success", "message": "Webhook received successfully" }
```

| Status | Message | What the gateway does |
| --- | --- | --- |
| 200 | `Webhook received successfully` | Done. Also returned for ignored events and unknown orders. |
| 400 | `Invalid webhook signature` | Retries, then gives up |
| 500 | Server error, for example the database is down | Retries later (Razorpay for about a day, Stripe for up to 3 days) |

The paid amount in the event must match the payment, or nothing is credited and an error is logged.

`main.ts` keeps the raw request body for `/api/payments/webhooks/*` only, because signatures are checked against the exact bytes received.

**Setting up webhooks**

- Razorpay dashboard → Settings → Webhooks: URL `https://<your-host>/api/payments/webhooks/razorpay`, events `payment.captured` and `order.paid`, and a secret that you also put in `RAZORPAY_WEBHOOK_SECRET`.
- Stripe dashboard → Developers → Webhooks: URL `https://<your-host>/api/payments/webhooks/stripe`, event `payment_intent.succeeded`. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
- Locally, gateways can't reach `localhost`. Use a tunnel such as `ngrok http 3001` and put the ngrok URL in the Razorpay dashboard. For Stripe you can instead run `stripe listen --forward-to localhost:3001/api/payments/webhooks/stripe`, which prints the `whsec_...` secret to use.

---

## 30-minute expiry

Each top-up adds a delayed BullMQ job to the `payment-queue` queue (job name `expire-payment`, job ID `expire-<paymentId>`, data `{ paymentId }`), on the same Redis connection as the live queue.

When it runs, if the payment is still `PENDING`:

1. It asks the gateway whether the order was paid (Razorpay: payments of the order; Stripe: PaymentIntent status). A slow UPI payment may have gone through.
2. Paid: the wallet is credited and the payment becomes `SUCCESS`.
3. Not paid: the payment becomes `CANCELLED`. For Stripe the PaymentIntent is also cancelled so it can't be paid later. Razorpay orders can't be cancelled; if one is paid later anyway, its webhook still credits the wallet.

If the gateway can't be reached, the job is retried up to 5 times with exponential backoff, starting at 1 minute. A successful verify or webhook removes the job.

---

## Code map

| Part | Location |
| --- | --- |
| Endpoints | [payment.controller.ts](../../src/modules/payments/presentation/controllers/payment.controller.ts), [payment-webhook.controller.ts](../../src/modules/payments/presentation/controllers/payment-webhook.controller.ts) |
| DTOs | [create-payment.dto.ts](../../src/modules/payments/presentation/dto/create-payment.dto.ts), [verify-payment.dto.ts](../../src/modules/payments/presentation/dto/verify-payment.dto.ts), [get-transaction-history.dto.ts](../../src/modules/payments/presentation/dto/get-transaction-history.dto.ts) |
| Use cases | [usecase/](../../src/modules/payments/application/usecase) (create, verify, history, webhook, expire, complete) |
| Gateway interface | [payment-gateway.port.ts](../../src/modules/payments/application/ports/out/payment-gateway.port.ts) |
| Gateways and resolver | [adapters/](../../src/modules/payments/infrastructure/adapters) |
| Expiry queue | [queue/](../../src/modules/payments/infrastructure/queue) |
| Wallet credit port | [wallet-credit.port.ts](../../src/modules/payments/application/ports/out/wallet-credit.port.ts), implemented in the [wallet module](wallet.md) |
| Ledger port | [wallet-top-up-ledger.port.ts](../../src/modules/payments/application/ports/out/wallet-top-up-ledger.port.ts), implemented in the [ledger module](ledger.md) |
| Statuses and gateways | [enums/](../../src/modules/payments/domain/enums) |
| Amount rules | [amount.vo.ts](../../src/modules/payments/domain/value-objects/amount.vo.ts) |
| Tests | [test/](../../src/modules/payments/test) |

**Adding a gateway:** add it to the `PaymentGateway` enum, write a class that implements `IPaymentGateway`, and add it to the resolver in [payment.providers.ts](../../src/modules/payments/providers/payment.providers.ts). TypeScript fails to compile until the resolver has a class for every enum value. No use case changes.
