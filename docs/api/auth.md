# Auth module

Signup, signin, OTP, Google login, password reset and tokens. Shared rules, cookies and error shapes are in the [API overview](README.md).

| Method | Path | Purpose |
| --- | --- | --- |
| POST | [`/api/auth/signup/user`](#post-apiauthsignupuser) | Register a normal user |
| POST | [`/api/auth/signup/advertiser`](#post-apiauthsignupadvertiser) | Register an advertiser |
| POST | [`/api/auth/signup/confirm`](#post-apiauthsignupconfirm) | Confirm signup with the OTP |
| POST | [`/api/auth/signin`](#post-apiauthsignin) | Sign in a user or advertiser |
| POST | [`/api/auth/admin/signin`](#post-apiauthadminsignin) | Sign in an admin |
| POST | [`/api/auth/logout`](#post-apiauthlogout) | Sign out |
| POST | [`/api/auth/refresh-token`](#post-apiauthrefresh-token) | Get a new access token |
| GET | [`/api/auth/google`](#get-apiauthgoogle) | Start Google login |
| GET | [`/api/auth/google/callback`](#get-apiauthgooglecallback) | Google returns here |
| POST | [`/api/auth/otp/generate`](#post-apiauthotpgenerate) | Send an OTP |
| POST | [`/api/auth/otp/resend`](#post-apiauthotpresend) | Send a new OTP |
| POST | [`/api/auth/otp/verify`](#post-apiauthotpverify) | Check an OTP on its own |
| POST | [`/api/auth/verify-reset-password`](#post-apiauthverify-reset-password) | Verify the reset password OTP |
| POST | [`/api/auth/reset-password`](#post-apiauthreset-password) | Set the new password |

## Flows

**Signup**

1. `POST /auth/signup/user` or `/auth/signup/advertiser`. Keep `data.id` from the response.
2. The user receives a 6-digit OTP by email.
3. `POST /auth/signup/confirm` with that `id` and the OTP. The user is now signed in.

**Unverified user tries to sign in**

1. `POST /auth/signin` returns 400 with `data.isVerified: false`.
2. `POST /auth/otp/generate` with purpose `registration`. Keep `data.id`.
3. `POST /auth/signup/confirm`.

**Forgot password**

1. `POST /auth/otp/generate` with purpose `reset_password`. Keep `data.id`.
2. `POST /auth/verify-reset-password` with that `id` and the OTP. This sets the `resetPassword` cookie.
3. `POST /auth/reset-password` within 5 minutes.

> Do not call `/auth/otp/verify` inside these flows. A correct OTP is deleted as soon as it is verified, so the next step would fail with `Session expired`.

## OTP rules

| Rule | Value |
| --- | --- |
| Length | 6 digits |
| Valid for | 5 minutes. A wrong attempt or a resend restarts the 5 minutes |
| Wrong attempts | The 6th wrong attempt ends the session. A resend does not reset the count |
| Resends | 3 per session |
| Resend wait | 30 seconds, given as `otpResendAt`. The server does not enforce it, so the frontend must run the countdown |

Errors that any OTP check can return (all 400):

| Message | `data` | Meaning |
| --- | --- | --- |
| `Incorrect creadentials` | `null` | Wrong OTP, the user can try again |
| `Session expired` | `{ "cachedUser": false }` | OTP expired, already used, or unknown `id` |
| `Session expired` | `null` | Too many wrong attempts, start again |
| `In valid otp purpose` | `null` | The OTP was created for a different purpose |

---

## POST /api/auth/signup/user

Registers a normal user and emails an OTP. **Access:** public.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `firstName` | string | Yes | Not empty |
| `lastName` | string | Yes | Not empty |
| `email` | string | Yes | Valid email |
| `password` | string | Yes | At least 8 characters |
| `confirmPassword` | string | Yes | See the note |
| `dob` | string | Yes | ISO date such as `2000-05-14`. Age must be at least 12 |
| `gender` | string | Yes | [Gender](README.md#shared-values) |

```json
{
  "firstName": "Anna",
  "lastName": "Joseph",
  "email": "anna@example.com",
  "password": "Secret@123",
  "confirmPassword": "Secret@123",
  "dob": "2000-05-14",
  "gender": "FEMALE"
}
```

**201**

```json
{
  "status": "success",
  "message": "OTP generated and sent to email successfully",
  "data": {
    "id": "6f1c2a9e-3b5d-4e7a-9c11-2d8f0a4b7e65",
    "purpose": "registration",
    "otpResendAt": "2026-01-15T10:00:30.000Z"
  }
}
```

| Status | Message |
| --- | --- |
| 400 | `User already exit` (a verified account uses this email) |
| 400 | `Age must be at least 12 years old` |

> The server does **not** compare `password` with `confirmPassword` here, and does not check password strength beyond the length. Do both in the frontend. Use the [strong password rule](#post-apiauthreset-password) so signup and reset match.

---

## POST /api/auth/signup/advertiser

Registers an advertiser and emails an OTP. **Access:** public.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `firstName` | string | Yes | Not empty |
| `lastName` | string | Yes | Not empty |
| `email` | string | Yes | Valid email |
| `password` | string | Yes | At least 8 characters |
| `confirmPassword` | string | Yes | Not compared by the server, as above |
| `companyName` | string | Yes | Not empty |

**201:** same response as [user signup](#post-apiauthsignupuser).

| Status | Message |
| --- | --- |
| 400 | `User already exit` |

---

## POST /api/auth/signup/confirm

Verifies the signup OTP, marks the account as verified and signs the user in. **Access:** public.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `id` | string | Yes | `data.id` from signup or `/auth/otp/generate` |
| `otp` | number | Yes | 6 digits |

**200**, and sets the `accessToken` and `refreshToken` cookies:

```json
{
  "status": "success",
  "message": "Signup successfull",
  "data": {
    "user": {
      "id": "6f1c2a9e-3b5d-4e7a-9c11-2d8f0a4b7e65",
      "displayName": "Anna Joseph",
      "email": "anna@example.com"
    },
    "role": "USER"
  }
}
```

Errors: see [OTP rules](#otp-rules). This body has no validation, so a missing field can cause a 500.

---

## POST /api/auth/signin

Signs in a user or advertiser. Admins must use the admin endpoint. **Access:** public.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `email` | string | Yes | Valid email |
| `password` | string | Yes | At least 8 characters |

**200**, and sets the `accessToken` and `refreshToken` cookies:

```json
{
  "status": "success",
  "message": "User successfully signined",
  "data": {
    "user": {
      "id": "6f1c2a9e-3b5d-4e7a-9c11-2d8f0a4b7e65",
      "displayName": "Anna Joseph",
      "email": "anna@example.com",
      "avatarUrl": "https://res.cloudinary.com/..."
    },
    "role": "USER"
  }
}
```

`avatarUrl` is missing when the user has no avatar. It is the stored URL, **not** a signed one, so an uploaded avatar will not load from it. Use [`GET /api/user/base`](user.md#get-apiuserbase) to show the avatar.

| Status | Message | `data` |
| --- | --- | --- |
| 400 | `Incorrect creadentials` | `null` |
| 400 | `User not verified` | `{ "isVerified": false }` |
| 400 | `Your account is suspended.` | `null` |
| 400 | `User does not exist` (deleted account) | `null` |

> The `accessToken` cookie from this endpoint lasts only 10 seconds, so the frontend needs the [refresh flow](README.md#refreshing-the-token) working from the start.

---

## POST /api/auth/admin/signin

Signs in an admin. **Access:** public.

Same fields as [signin](#post-apiauthsignin). The password must also match the [strong password rule](#post-apiauthreset-password).

**200:** same shape as signin, with the message `Admin signin successfull` and `role` set to `ADMIN`.

| Status | Message |
| --- | --- |
| 400 | `Incorrect creadentials` (also for accounts that are not admins) |
| 400 | `Password is not strong enough` |

---

## POST /api/auth/logout

Revokes the user's stored refresh tokens and clears both cookies. **Access:** any signed-in account. **Body:** none.

**200**

```json
{ "status": "success", "message": "Successfully logout" }
```

- This needs a valid access token. On a 401, refresh and try again, otherwise the cookies are not cleared.
- **Known issue:** `refresh-token` does not check the revoked flag, so a copied refresh token keeps working until it expires.

---

## POST /api/auth/refresh-token

Issues a new `accessToken` cookie. The refresh token itself is not replaced. **Access:** `refreshToken` cookie. **Body:** none.

**200** with an empty body.

| Status | Message |
| --- | --- |
| 401 | `Missing Token` |
| 401 | `Invalid token` |
| 400 | `User does not exist` |

---

## GET /api/auth/google

Starts Google login. **Access:** public.

Open it as a page navigation, not with `fetch`, because it redirects to Google.

| Query | Type | Required | Rules |
| --- | --- | --- | --- |
| `state` | string | Yes | Base64 of `{ "intent", "role" }`. Both are required |

- `intent`: `login` or `signup`
- `role`: `USER` or `ADVERTISER`

```ts
const state = btoa(JSON.stringify({ intent: 'signup', role: 'ADVERTISER' }));
window.location.href =
  `http://localhost:3001/api/auth/google?state=${encodeURIComponent(state)}`;
```

| Case | Result |
| --- | --- |
| The email already has an account | Signs in. `intent` and `role` are ignored |
| New email, `intent: login` | Creates a `USER` account |
| New email, `intent: signup` | Creates an account with the given `role` |
| `state` is missing or not valid | Redirects to the [failure page](#get-apiauthgooglecallback) |

The server adds a random nonce to the state it sends to Google and keeps the same nonce in the `googleOAuthNonce` cookie for 10 minutes. This proves that the browser that finishes the login also started it. Starting a second login in another tab cancels the first one.

---

## GET /api/auth/google/callback

Google redirects here. The frontend never calls it. It sets both token cookies and redirects the browser:

| Role | Redirects to |
| --- | --- |
| `USER` | `FRONTEND_BASE_URL` + `/home` |
| `ADVERTISER` | `FRONTEND_BASE_URL` + `/advertiser` |

The nonce in the returned `state` must match the `googleOAuthNonce` cookie. This is checked before the code is exchanged, and the cookie is removed whatever the result is.

Any failure redirects to `FRONTEND_BASE_URL` + `/login?error=google_login_failed`: a missing or wrong nonce, a cancelled login, a Google error, or a suspended account. The exact reason is only in the server log.

> **Setup:** the browser sends the cookie only to the host that set it. So `GOOGLE_REDIRECTION_URL` must use the same host that the browser used to open `/api/auth/google`. If the frontend forwards `/api` to the server, that is the frontend's host. Different ports on `localhost` count as the same host.

Accounts created through Google start verified, with `isProfileCompleted: false`.

---

## POST /api/auth/otp/generate

Emails an OTP to an existing account. **Access:** public.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `email` | string | Yes | Valid email |
| `purpose` | string | Yes | `registration` or `reset_password` for the flows above |

**200:** same response as [user signup](#post-apiauthsignupuser), with the `purpose` you sent.

If no account uses the email, the response still looks successful but no email is sent. This hides which emails are registered, so show a neutral message such as "If this email is registered, we sent a code."

---

## POST /api/auth/otp/resend

Sends a new OTP and cancels the old one. **Access:** public.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `id` | string | Yes | `data.id` from the first OTP response |

**200**

```json
{
  "status": "success",
  "message": "New OTP is send to the email",
  "data": { "otpResendAt": "2026-01-15T10:01:00.000Z" }
}
```

| Status | Message | Meaning |
| --- | --- | --- |
| 400 | `Please try again` (`data.cachedUser: false`) | The OTP session expired, start again |
| 400 | `Too many attempts, try again after sometimes` | All 3 resends are used |

---

## POST /api/auth/otp/verify

Checks an OTP on its own. Signup, password reset and email change have their own verify endpoints, so you normally do not need this one. **Access:** public.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `id` | string | Yes | `data.id` from the OTP response |
| `otp` | number | Yes | A JSON number, not a string |
| `purpose` | string | Yes | [OTP purpose](README.md#shared-values), same as when it was created |

**200**, without the usual wrapper:

```json
{ "email": "anna@example.com", "purpose": "registration" }
```

Errors: see [OTP rules](#otp-rules).

---

## POST /api/auth/verify-reset-password

Verifies a `reset_password` OTP and sets the `resetPassword` cookie for 5 minutes. **Access:** public.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `id` | string | Yes | `data.id` from `/auth/otp/generate` |
| `otp` | number | Yes | 6 digits |

**200**

```json
{ "status": "success", "message": "OTP verified successfully" }
```

Errors: see [OTP rules](#otp-rules).

---

## POST /api/auth/reset-password

Sets a new password. **Access:** `resetPassword` cookie. The cookie works once.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `password` | string | Yes | Strong password |
| `confirmPassword` | string | Yes | Same as `password` |

**Strong password:** at least 8 characters, with an uppercase letter, a lowercase letter, a number and a special character.

```ts
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/
```

**200.** The user is not signed in, so use `role` to choose the signin page.

```json
{
  "status": "success",
  "message": "Password changed successfully",
  "data": { "role": "USER" }
}
```

| Status | Message |
| --- | --- |
| 400 | `Password is not strong enough` |
| 400 | `Password not matching` |
| 401 | `Session expired` (cookie missing, expired or already used) |

---

## Code map

| Part | Location |
| --- | --- |
| Signup, signin, logout | [signup.controller.ts](../../src/modules/auth/presentation/controller/signup.controller.ts) |
| OTP | [otp.controller.ts](../../src/modules/auth/presentation/controller/otp.controller.ts) |
| Google login | [google.auth.controller.ts](../../src/modules/auth/presentation/controller/google.auth.controller.ts), [google.strategy.ts](../../src/modules/auth/infrastructure/strategies/google.strategy.ts) |
| Refresh token | [refresh-token.controller.ts](../../src/modules/auth/presentation/controller/refresh-token.controller.ts) |
| Password reset | [reset.password.controller.ts](../../src/modules/auth/presentation/controller/reset.password.controller.ts) |
| DTOs | [presentation/dto](../../src/modules/auth/presentation/dto) |
| Use cases | [application/use-cases](../../src/modules/auth/application/use-cases) |
| OTP limits | [otp-policy.ts](../../src/shared/domain/service/otp-policy.ts) |
| Token signing and guards | [auth-security](../../src/modules/auth-security) |
