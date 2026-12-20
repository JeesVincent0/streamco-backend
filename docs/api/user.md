# User module

The signed-in user's profile, and user management for admins. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose | Scope |
| --- | --- | --- | --- |
| GET | [`/api/user/base`](#get-apiuserbase) | Basic data for the header or session | `USER:READ` |
| GET | [`/api/user/profile/:id`](#get-apiuserprofileid) | Full profile | `USER:READ` |
| PUT | [`/api/user/profile/update-basic`](#put-apiuserprofileupdate-basic) | Update basic details | `USER:WRITE` |
| PUT | [`/api/user/profile/social-links`](#put-apiuserprofilesocial-links) | Update social links | `USER:WRITE` |
| POST | [`/api/user/profile/avatar`](#post-apiuserprofileavatar) | Upload an avatar | None |
| PUT | [`/api/user/profile/update-email`](#put-apiuserprofileupdate-email) | Start an email change | `USER:WRITE` |
| POST | [`/api/user/profile/verify-otp`](#post-apiuserprofileverify-otp) | Finish an email change | `USER:WRITE` |
| GET | [`/api/admin/users`](#get-apiadminusers) | List users | `ADMIN:READ` |
| PATCH | [`/api/admin/users/:id/status`](#patch-apiadminusersidstatus) | Change a user's status | `ADMIN:WRITE` |

Every endpoint uses `AccessTokenGuard` and `ScopeGuard`. `ActiveUserGuard` is not used here, so a suspended user can still call these until their session ends.

---

## GET /api/user/base

Small user object for the header and for restoring a session after a page reload. **Scope:** `USER:READ`.

**200**

```json
{
  "status": "success",
  "message": "Base user data fetched successfully",
  "data": {
    "user": {
      "id": "6f1c2a9e-3b5d-4e7a-9c11-2d8f0a4b7e65",
      "email": "anna@example.com",
      "displayName": "Anna Joseph",
      "avatarUrl": "https://res.cloudinary.com/..."
    },
    "role": "USER"
  }
}
```

`avatarUrl` is a signed URL, and is missing when the user has no avatar.

| Status | Message |
| --- | --- |
| 400 | `User does not exist` |

> **Known issue:** avatars that come from a Google account are also converted to a Cloudinary URL, so the returned link does not load. Show a fallback image. The cause is a typo (`https/lh3` instead of `https://lh3`) in [user.mappers.ts](../../src/modules/user/presentation/mappers/user.mappers.ts).

---

## GET /api/user/profile/:id

Full profile. **Scope:** `USER:READ`.

| Param | Meaning |
| --- | --- |
| `id` | User ID. If no user has this ID, the **signed-in user's** profile is returned |

**200**, when `role` is `USER`:

```json
{
  "status": "success",
  "message": "User data fetched successfully",
  "data": {
    "id": "6f1c2a9e-3b5d-4e7a-9c11-2d8f0a4b7e65",
    "firstName": "Anna",
    "lastName": "Joseph",
    "displayName": "Anna Joseph",
    "email": "anna@example.com",
    "role": "USER",
    "status": "ACTIVE",
    "isVerified": true,
    "isProfileCompleted": true,
    "createdAt": "2026-01-15T10:00:00.000Z",
    "dob": "2000-05-14T00:00:00.000Z",
    "location": null,
    "contentType": "SAFE_MODE",
    "gender": "FEMALE",
    "socialLinks": [
      { "type": "INSTAGRAM", "url": "https://instagram.com/anna" }
    ],
    "avatarUrl": "https://res.cloudinary.com/...",
    "bio": null
  }
}
```

When `role` is `ADVERTISER`, the fields `dob`, `location`, `contentType`, `gender`, `socialLinks` and `bio` are not present, and `companyName` (string or `null`) is added.

- `avatarUrl` is missing when there is no avatar.
- For an admin account, `data` is missing.
- Any signed-in user can read any profile by ID, including the email.
- Compare the returned `id` with the one you asked for, because an unknown ID returns your own profile.

---

## PUT /api/user/profile/update-basic

Updates basic details. **Scope:** `USER:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `displayName` | string | Yes | Up to 30 characters |
| `bio` | string | No | Up to 160 characters |
| `gender` | string | No | [Gender](README.md#shared-values) |
| `dob` | string | No | ISO date such as `2000-05-14` |
| `companyName` | string | No | For advertisers |

```json
{ "displayName": "Anna J", "bio": "Cooking and travel", "gender": "FEMALE" }
```

**200**

```json
{
  "status": "success",
  "message": "User basic information updated successfully"
}
```

- Fields you leave out keep their old value.
- Leave `gender` and `dob` out when they are empty. An empty string fails validation.
- An empty `bio` or `companyName` is ignored, so these cannot be cleared.

---

## PUT /api/user/profile/social-links

Adds, replaces or removes social links. For `USER` accounts only. **Scope:** `USER:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `instagram` | string | Yes | Up to 100 characters. A full `https` URL on an allowed site, or `""` to remove the link |
| `facebook` | string | Yes | Same |
| `youtube` | string | Yes | Same |
| `x` | string | Yes | Same |

```json
{
  "instagram": "https://instagram.com/anna",
  "facebook": "",
  "youtube": "",
  "x": ""
}
```

**200**

```json
{ "status": "success", "message": "User social links updated" }
```

| Status | Message |
| --- | --- |
| 400 | `Invalid url for INSTAGRAM` (or another type) when the URL is not `https` or is on another site |

- Send all four fields. An empty string removes the saved link, and does nothing when there is none.
- Allowed sites, including subdomains such as `www.`: `instagram.com`; `x.com` or `twitter.com`; `facebook.com`; `youtube.com` or `youtu.be`.
- The letter case of the path is kept. Links saved before this rule still load, but must follow it when they are sent again.
- An advertiser who sends a link gets a 500.

---

## POST /api/user/profile/avatar

Uploads a new avatar. **Scope:** none, only a valid access token.

Send `multipart/form-data`:

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `file` | file | Yes | jpg, jpeg, png or webp, up to 5 MB |

```ts
const form = new FormData();
form.append('file', file);
await api.post('/user/profile/avatar', form);
```

**201**

```json
{ "status": "success", "message": "User avatar updated successfully" }
```

The new URL is not returned. Call [`GET /api/user/base`](#get-apiuserbase) to get it.

| Status | Message |
| --- | --- |
| 400 | `Only image files are allowed!` |
| 413 | `File too large` |
| 500 | No file was sent |

---

## PUT /api/user/profile/update-email

Starts an email change by sending an OTP to the **new** address. The email does not change yet. **Scope:** `USER:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `email` | string | Yes | Valid email |

**200**

```json
{
  "status": "success",
  "message": "OTP send to the new email",
  "data": {
    "id": "6f1c2a9e-3b5d-4e7a-9c11-2d8f0a4b7e65",
    "purpose": "CHANGE_EMAIL",
    "otpResendAt": "2026-01-15T10:00:30.000Z"
  }
}
```

| Status | Message |
| --- | --- |
| 400 | `Use another email ID` (another account uses it) |

To send the code again, use [`POST /api/auth/otp/resend`](auth.md#post-apiauthotpresend) with `data.id`.

---

## POST /api/user/profile/verify-otp

Finishes the email change. **Scope:** `USER:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `id` | string | Yes | `data.id` from `update-email` |
| `otp` | number | Yes | A JSON number, not a string |
| `purpose` | string | Yes | `CHANGE_EMAIL` |

**200**

```json
{ "status": "success", "message": "User email successfully updated" }
```

Errors: see [OTP rules](auth.md#otp-rules).

---

## GET /api/admin/users

Lists users. **Scope:** `ADMIN:READ`.

| Query | Default | Values |
| --- | --- | --- |
| `page` | 1 | 1 or more |
| `limit` | 10 | See the note |
| `sortBy` | `createdAt` | `createdAt` `displayName` `email` |
| `order` | `desc` | `asc` `desc` |
| `role` | All | `USER` `ADVERTISER` `ADMIN` |
| `status` | All | `ACTIVE` `SUSPENDED` `DELETED` |
| `isVerified` | All | `true` `false` |
| `search` | None | Matches display name or email, up to 100 characters |

Unknown values for `sortBy`, `order`, `role`, `status` and `isVerified` are ignored and the default is used.

**200**

```json
{
  "status": "success",
  "message": "All users data fetched successfully",
  "data": {
    "users": [
      {
        "id": "6f1c2a9e-3b5d-4e7a-9c11-2d8f0a4b7e65",
        "displayName": "Anna Joseph",
        "email": "anna@example.com",
        "status": "ACTIVE",
        "role": "USER",
        "isVerified": true
      }
    ],
    "pagination": { "page": "1", "limit": 10, "totalPages": 4 }
  }
}
```

> **Known issues:** the query is not converted to numbers. So `limit` is **always 10**, whatever you send, and `pagination.page` comes back as a **string** when you send `page`. Use `Number(pagination.page)`. `totalPages` is 0 when nothing matches.

---

## PATCH /api/admin/users/:id/status

Changes a user's status. **Scope:** `ADMIN:WRITE`.

| Param | Meaning |
| --- | --- |
| `id` | User ID |

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `status` | string | Yes | `ACTIVE` `SUSPENDED` `DELETED` |

**204** with no body.

| Status | Message |
| --- | --- |
| 400 | `Status must be one of: ACTIVE, SUSPENDED, DELETED` (in an array) |
| 400 | `User does not exist` |
| 400 | `Unsupported user role` (the target is an admin) |

---

## Code map

| Part | Location |
| --- | --- |
| Profile endpoints | [user.controller.ts](../../src/modules/user/presentation/controller/user.controller.ts) |
| Admin endpoints | [admin.controller.ts](../../src/modules/user/presentation/controller/admin.controller.ts) |
| DTOs | [presentation/dto](../../src/modules/user/presentation/dto) |
| Admin list query rules | [normalize-get-users-query.ts](../../src/modules/user/application/utility/normalize-get-users-query.ts) |
| Use cases | [application/use-cases](../../src/modules/user/application/use-cases) |
| Response mapping | [user.mappers.ts](../../src/modules/user/presentation/mappers/user.mappers.ts) |
| Avatar upload limits | [multer-config.service.ts](../../src/shared/infrastructure/storage/multer-config.service.ts) |
