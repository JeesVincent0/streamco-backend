# Streamco API documentation

One file per module, matching `src/modules/`. Read this page first: it covers the rules every endpoint shares.

| Module | What it covers | Source |
| --- | --- | --- |
| [auth](auth.md) | Signup, signin, OTP, Google login, password reset, token refresh, logout | [src/modules/auth](../../src/modules/auth) |
| [user](user.md) | Own profile, avatar, email change; admin user management | [src/modules/user](../../src/modules/user) |
| [category](category.md) | Stream categories | [src/modules/category](../../src/modules/category) |
| [channels](channels.md) | Create and read channels; admin channel management | [src/modules/channels](../../src/modules/channels) |
| [live](live.md) | Schedule lives, calendar, cancel; advertiser live list | [src/modules/live](../../src/modules/live) |
| [analytics](analytics.md) | Auction analytics for advertisers | [src/modules/analytics](../../src/modules/analytics) |
| [payments](payments.md) | Wallet top-up with Razorpay or Stripe, verify, webhooks | [src/modules/payments](../../src/modules/payments) |
| [wallet](wallet.md) | Wallet balance and transaction history | [src/modules/wallet](../../src/modules/wallet) |
| [ledger](ledger.md) | Double-entry money records; no endpoints | [src/modules/ledger](../../src/modules/ledger) |
| [health](health.md) | Redis health check | [src/shared/health](../../src/shared/health) |

`src/modules/auth-security` has no endpoints. It provides the tokens, guards and scopes described under [Authentication](#authentication) and [Authorization](#authorization).

## All endpoints

**Access** is the minimum needed to call the endpoint. "User" means any signed-in user or advertiser.

| Method | Path | Access | Module |
| --- | --- | --- | --- |
| POST | `/api/auth/signup/user` | Public | [auth](auth.md#post-apiauthsignupuser) |
| POST | `/api/auth/signup/advertiser` | Public | [auth](auth.md#post-apiauthsignupadvertiser) |
| POST | `/api/auth/signup/confirm` | Public | [auth](auth.md#post-apiauthsignupconfirm) |
| POST | `/api/auth/signin` | Public | [auth](auth.md#post-apiauthsignin) |
| POST | `/api/auth/admin/signin` | Public | [auth](auth.md#post-apiauthadminsignin) |
| POST | `/api/auth/logout` | Any signed-in account | [auth](auth.md#post-apiauthlogout) |
| POST | `/api/auth/refresh-token` | Refresh token cookie | [auth](auth.md#post-apiauthrefresh-token) |
| GET | `/api/auth/google` | Public | [auth](auth.md#get-apiauthgoogle) |
| GET | `/api/auth/google/callback` | Called by Google | [auth](auth.md#get-apiauthgooglecallback) |
| POST | `/api/auth/otp/generate` | Public | [auth](auth.md#post-apiauthotpgenerate) |
| POST | `/api/auth/otp/resend` | Public | [auth](auth.md#post-apiauthotpresend) |
| POST | `/api/auth/otp/verify` | Public | [auth](auth.md#post-apiauthotpverify) |
| POST | `/api/auth/verify-reset-password` | Public | [auth](auth.md#post-apiauthverify-reset-password) |
| POST | `/api/auth/reset-password` | Reset password cookie | [auth](auth.md#post-apiauthreset-password) |
| GET | `/api/user/base` | User | [user](user.md#get-apiuserbase) |
| GET | `/api/user/profile/:id` | User | [user](user.md#get-apiuserprofileid) |
| PUT | `/api/user/profile/update-basic` | User | [user](user.md#put-apiuserprofileupdate-basic) |
| PUT | `/api/user/profile/social-links` | User | [user](user.md#put-apiuserprofilesocial-links) |
| POST | `/api/user/profile/avatar` | User | [user](user.md#post-apiuserprofileavatar) |
| PUT | `/api/user/profile/update-email` | User | [user](user.md#put-apiuserprofileupdate-email) |
| POST | `/api/user/profile/verify-otp` | User | [user](user.md#post-apiuserprofileverify-otp) |
| GET | `/api/admin/users` | Admin | [user](user.md#get-apiadminusers) |
| PATCH | `/api/admin/users/:id/status` | Admin | [user](user.md#patch-apiadminusersidstatus) |
| GET | `/api/admin/categories` | Any signed-in account | [category](category.md#get-apiadmincategories) |
| POST | `/api/admin/categories/create` | Admin | [category](category.md#post-apiadmincategoriescreate) |
| POST | `/api/admin/categories/:id/status` | Admin | [category](category.md#post-apiadmincategoriesidstatus) |
| POST | `/api/channels/create` | User | [channels](channels.md#post-apichannelscreate) |
| GET | `/api/channels` | User | [channels](channels.md#get-apichannels) |
| GET | `/api/channel/:id` | Channel owner | [channels](channels.md#get-apichannelid) |
| GET | `/api/admin/channels` | Admin | [channels](channels.md#get-apiadminchannels) |
| GET | `/api/admin/channels/:id` | Admin | [channels](channels.md#get-apiadminchannelsid) |
| PATCH | `/api/admin/channels/:id/status` | Admin | [channels](channels.md#patch-apiadminchannelsidstatus) |
| POST | `/api/live/:id/schedule` | Active user | [live](live.md#post-apiliveidschedule) |
| GET | `/api/live/:id/month` | Active user | [live](live.md#get-apiliveidmonth) |
| GET | `/api/live/:id/day` | Active user | [live](live.md#get-apiliveidday) |
| GET | `/api/live/scheduled/:id` | Active user | [live](live.md#get-apilivescheduledid) |
| PATCH | `/api/live/scheduled/:id/:id2` | Active user | [live](live.md#patch-apilivescheduledidid2) |
| GET | `/api/advertiser/scheduled-live` | Active user | [live](live.md#get-apiadvertiserscheduled-live) |
| GET | `/api/advertiser/scheduled-live/:id/auction-analytics` | Active user | [analytics](analytics.md#get-apiadvertiserscheduled-liveidauction-analytics) |
| POST | `/api/payments/top-up` | Active user | [payments](payments.md#post-apipaymentstop-up) |
| POST | `/api/payments/verify` | Active user | [payments](payments.md#post-apipaymentsverify) |
| POST | `/api/payments/webhooks/razorpay` | Called by Razorpay | [payments](payments.md#post-apipaymentswebhooksrazorpay) |
| POST | `/api/payments/webhooks/stripe` | Called by Stripe | [payments](payments.md#post-apipaymentswebhooksstripe) |
| GET | `/api/wallet` | Active user | [wallet](wallet.md#get-apiwallet) |
| GET | `/api/wallet/transactions` | Active user | [wallet](wallet.md#get-apiwallettransactions) |
| GET | `/api/health/redis` | Public | [health](health.md#get-apihealthredis) |

## Basics

- **Base URL (local):** `http://localhost:3001/api`. The port comes from `PORT` and defaults to 3001.
- **Body format:** JSON, up to 50 MB. The avatar upload is the one exception and uses `multipart/form-data`.
- **Dates** in responses are ISO 8601 UTC strings, such as `2026-01-20T14:30:00.000Z`.
- **IDs** are UUID strings. Channels are the exception: every `:id` that means a channel is its **`channelId` handle**, such as `jees_live`.

### Calling from the browser

Tokens live in httpOnly cookies, so JavaScript cannot read them. Send credentials with every request:

```ts
// fetch
await fetch('http://localhost:3001/api/user/base', { credentials: 'include' });

// axios
const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  withCredentials: true,
});
```

CORS allows only the origin of `FRONTEND_BASE_URL` (`http://localhost:3000` by default in development), with the methods `GET`, `POST`, `PUT`, `PATCH` and `DELETE`.

## Authentication

| Cookie | Token lifetime | Cookie lifetime | Set by |
| --- | --- | --- | --- |
| `accessToken` | 5 minutes | Varies, see below | Signin, signup confirm, Google callback, refresh |
| `refreshToken` | 7 days | 7 days | Signin, signup confirm, Google callback |
| `resetPassword` | 5 minutes | 5 minutes, sent only to `/api/auth` | Verify reset password OTP |
| `googleOAuthNonce` | Not a token | 10 minutes, sent only to `/api/auth` | Start of Google login. Removed by the callback |

Every cookie is `httpOnly` and `SameSite=Lax`. It is also `Secure` when the server runs with `NODE_ENV=production`, so production needs https.

The `accessToken` cookie lifetime depends on which endpoint set it:

| Set by | Cookie lifetime |
| --- | --- |
| `POST /auth/signin` | 10 seconds |
| `POST /auth/signup/confirm`, `POST /auth/refresh-token`, Google callback | 5 minutes |
| `POST /auth/admin/signin` | 7 days (the token inside still expires after 5 minutes) |

### Refreshing the token

An expired session gives a `401` with the message `Missing Token` (cookie gone) or `Invalid token` (token expired). Treat both the same way:

1. Call `POST /api/auth/refresh-token`.
2. If it succeeds, retry the original request once.
3. If it also returns `401`, send the user to the signin page.

```ts
let refreshing: Promise<unknown> | null = null;

api.interceptors.response.use(undefined, async (error) => {
  const { config, response } = error;
  // Logout needs a valid access token, so it is the one auth call to retry.
  const isAuthCall =
    config?.url?.includes('/auth/') && !config.url.includes('/auth/logout');
  if (response?.status !== 401 || config._retried || isAuthCall) throw error;

  config._retried = true;
  // Share one refresh between requests that fail at the same time.
  refreshing ??= api.post('/auth/refresh-token').finally(() => {
    refreshing = null;
  });
  await refreshing;
  return api(config);
});
```

## Authorization

Guards run in the order listed on the controller. `AccessTokenGuard` is always first.

| Guard | Checks | Fails with |
| --- | --- | --- |
| `AccessTokenGuard` | Valid `accessToken` cookie | 401 `Missing Token` or `Invalid token` |
| `ScopeGuard` | The token has the scope in `@Scopes(...)` | 403 `Insufficient scope` |
| `ActiveUserGuard` | The account is not suspended or deleted | 403, code `USER_SUSPENDED` or `USER_NOT_EXISTS` |
| `ChannelOwnershipGuard` | The channel in `:id` belongs to the user | 403 `Permission denied` |
| `IsChannelActiveGuard` | The channel in `:id` has status `ACTIVE` | 403, code `CHANNEL_BLOCKED` |

Both channel guards return 400 `Use another channel ID` when the channel does not exist.

Scopes given to each role at signin:

| Role | Scopes |
| --- | --- |
| `USER`, `ADVERTISER` | `USER:READ` `USER:WRITE` |
| `ADMIN` | `ADMIN:READ` `ADMIN:WRITE` `USER:READ` `USER:WRITE` |

- Users and advertisers have the same scopes, so the API does not stop a normal user from calling `/api/advertiser/...`. The frontend must route by `role`.
- After a token refresh, an admin no longer has `USER:WRITE`.

## Success responses

Most endpoints return this shape:

```json
{
  "status": "success",
  "message": "Channels fetched successfully",
  "data": {}
}
```

`data` is left out when there is nothing to return. These endpoints are different:

| Endpoint | Returns |
| --- | --- |
| `POST /auth/otp/verify` | Plain object, no wrapper |
| `GET /health/redis` | Plain object, no wrapper |
| `POST /auth/refresh-token` | 200 with an empty body |
| `PATCH /admin/users/:id/status`, `POST /admin/categories/:id/status` | 204 with no body |
| `GET /auth/google`, `GET /auth/google/callback` | A redirect |

### Pagination

List endpoints return a `pagination` object next to the items:

```json
{ "pagination": { "page": 1, "limit": 10, "totalPages": 4 } }
```

`GET /api/channels` is the exception: it puts `page`, `limit`, `total` and `totalPages` directly in `data`.

`search` finds the text anywhere in the field and ignores letter case. Characters such as `(` and `*` are matched as plain text, so do not escape them. It can have up to 100 characters; longer text returns 400 `search must be shorter than or equal to 100 characters`.

## Error responses

There are three error shapes. Check `statusCode` (or the HTTP status) first, then read the message.

**1. Business rule errors** (usually 400). `data` is `null` unless the endpoint documents a value.

```json
{ "statusCode": 400, "message": "Incorrect creadentials", "data": null }
```

**2. Framework errors:** validation, missing token, missing scope. For validation, `message` is an **array**.

```json
{
  "message": ["email must be an email"],
  "error": "Bad Request",
  "statusCode": 400
}
```

**3. Account or channel blocked** (403). Use `error.code` to choose what to show.

```json
{
  "success": false,
  "error": { "code": "USER_SUSPENDED", "message": "User suspended" }
}
```

Codes in use: `USER_NOT_EXISTS`, `USER_SUSPENDED`, `CHANNEL_BLOCKED`.

This helper reads all three:

```ts
export function getApiError(body: any): { code?: string; messages: string[] } {
  const message = body?.error?.message ?? body?.message ?? 'Something went wrong';
  return {
    code: body?.error?.code,
    messages: Array.isArray(message) ? message : [message],
  };
}
```

Things to know:

- **Unknown fields are rejected.** Sending a field that is not documented returns 400 `property <name> should not exist`.
- **"Not found" is a 400**, not a 404. A 404 means the URL is wrong.
- **Some message texts contain typos**, such as `Incorrect creadentials`. They are copied here exactly as the server sends them, so avoid matching on message text.
- **500** returns `{ "statusCode": 500, "message": "Internal server error" }`.

These errors can happen on any protected endpoint, so the module pages do not repeat them: 401 (no valid token), 403 (missing scope) and 400 (validation).

## Images

- **Sending:** channel images and live thumbnails are base64 data URIs inside the JSON body, such as `data:image/png;base64,iVBORw0...`. The avatar is a multipart file upload.
- **Allowed types:** jpg, jpeg, png, webp.
- **Receiving:** images are private. Endpoints return signed URLs meant to last 1 hour, so fetch them again instead of storing them. Exceptions are noted on the endpoint.

## Shared values

| Name | Values |
| --- | --- |
| User role | `USER` `ADVERTISER` `ADMIN` |
| User status | `ACTIVE` `SUSPENDED` `DELETED` |
| Gender | `MALE` `FEMALE` `NON_BINARY` `PREFER_NOT_TO_SAY` |
| Content type | `SAFE_MODE` `UNRESTRICTED` |
| Social link type | `INSTAGRAM` `FACEBOOK` `X` `YOUTUBE` |
| OTP purpose | `registration` `signin` `reset_password` `email_verification` `CHANGE_EMAIL` |
| Category status | `ACTIVE` `BLOCKED` |
| Channel status | `ACTIVE` `BLOCKED` `PENDING` |
| Live status | `SCHEDULED` `LIVE` `ENDED` `CANCELLED` |
| Live visibility | `PUBLIC` `PRIVATE` `UNLISTED` |
| Payment gateway | `RAZORPAY` `STRIPE` |
| Payment status | `PENDING` `SUCCESS` `CANCELLED` |
| Wallet transaction type | `WALLET_TOP_UP` |
| Wallet transaction direction | `CREDIT` `DEBIT` |

## For backend developers

- Each module page ends with a **Code map** that links the controllers, DTOs and use cases.
- Paths come from `ROUTES` in [routes.ts](../../src/shared/constants/routes.ts), and messages from [success-messages.ts](../../src/shared/constants/success-messages.ts) and [error-messages.ts](../../src/shared/constants/error-messages.ts).
- The response wrapper is [TransformResponseInterceptor](../../src/shared/interceptors/transform-response.intercepotors.ts), and the error filter is [AppExceptionFilter](../../src/shared/filters/app-exception.filter.ts).
- When you add or change an endpoint, update its module page and the [All endpoints](#all-endpoints) table in the same commit.
