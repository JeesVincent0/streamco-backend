# Channels module

Creating and reading channels, and channel management for admins. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose | Access |
| --- | --- | --- | --- |
| POST | [`/api/channels/create`](#post-apichannelscreate) | Create a channel | `USER:WRITE` |
| GET | [`/api/channels`](#get-apichannels) | List my channels | `USER:READ` |
| GET | [`/api/channel/:id`](#get-apichannelid) | One of my channels | Owner, active channel |
| GET | [`/api/admin/channels`](#get-apiadminchannels) | List all channels | `ADMIN:READ` |
| GET | [`/api/admin/channels/:id`](#get-apiadminchannelsid) | Any channel | `ADMIN:READ` |
| PATCH | [`/api/admin/channels/:id/status`](#patch-apiadminchannelsidstatus) | Block or activate | `ADMIN:WRITE` |

- `:id` is always the **`channelId` handle**, such as `jees_live`, not a UUID.
- Mind the paths: `/channels` (plural) creates and lists, `/channel/:id` (singular) reads one.

## Channel object

Returned by every endpoint that reads channels, except the admin list.

| Field | Type | Notes |
| --- | --- | --- |
| `channelId` | string | Public handle |
| `channelName` | string | |
| `bio` | string | Empty string when not set |
| `userId` | string | Owner's user ID |
| `status` | string | `ACTIVE` `BLOCKED` `PENDING` |
| `isLive` | boolean | |
| `subscribersCount` | number | |
| `profileImageUrl` | string or null | Signed URL |
| `backgroundBannerUrl` | string or null | Signed URL |
| `createdAt` | string | ISO date |

---

## POST /api/channels/create

Creates a channel for the signed-in user. A user can have more than one. **Scope:** `USER:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `channelName` | string | Yes | Up to 40 characters |
| `channelId` | string | Yes | Up to 20 characters: `a-z`, `0-9`, `_`. Must be unique |
| `bio` | string | No | Up to 500 characters |
| `profileImage` | string | No | [Base64 data URI](README.md#images) |
| `backgroundBanner` | string | No | [Base64 data URI](README.md#images) |

```json
{
  "channelName": "Jees Live",
  "channelId": "jees_live",
  "bio": "Live coding every week",
  "profileImage": "data:image/png;base64,iVBORw0..."
}
```

**200.** The channel itself is not returned.

```json
{ "status": "success", "message": "Channel created successfully" }
```

| Status | Message |
| --- | --- |
| 400 | `Use another channel ID` (the handle is taken) |
| 400 | `Invalid base64 string provided` |
| 400 | `Only image files are allowed!` |

---

## GET /api/channels

Lists the signed-in user's own channels, newest first. **Scope:** `USER:READ`.

| Query | Default | Values |
| --- | --- | --- |
| `page` | 1 | 1 or more |
| `limit` | 10 | 1 or more |
| `search` | None | Matches channel name or handle, up to 100 characters |

**200.** Page details sit directly in `data`, unlike other lists. `totalPages` is 0 when there are no channels.

```json
{
  "status": "success",
  "message": "Channels fetched successfully",
  "data": {
    "channels": [
      {
        "bio": "Live coding every week",
        "userId": "6f1c2a9e-3b5d-4e7a-9c11-2d8f0a4b7e65",
        "status": "ACTIVE",
        "isLive": false,
        "channelId": "jees_live",
        "createdAt": "2026-01-15T10:00:00.000Z",
        "channelName": "Jees Live",
        "profileImageUrl": "https://res.cloudinary.com/...",
        "subscribersCount": 0,
        "backgroundBannerUrl": null
      }
    ],
    "total": 1,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

---

## GET /api/channel/:id

Returns one channel for its owner's dashboard. This is not a public channel page: other users get a 403.

**Guards:** `AccessTokenGuard`, `ActiveUserGuard`, `ChannelOwnershipGuard`, `IsChannelActiveGuard`.

**200:** `data` is a [channel object](#channel-object). The message is `Base channel data fetched succesfully`.

| Status | Message or code | Meaning |
| --- | --- | --- |
| 400 | `Use another channel ID` | The channel does not exist |
| 403 | `Permission denied` | The channel belongs to someone else |
| 403 | code `CHANNEL_BLOCKED` | The channel is not active |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` | The account is not active |

---

## GET /api/admin/channels

Lists all channels. **Scope:** `ADMIN:READ`.

| Query | Default | Values |
| --- | --- | --- |
| `page` | 1 | 1 or more |
| `limit` | 10 | 1 or more |
| `sortBy` | `createdAt` | `channelId` `channelName` `createdAt` |
| `order` | `desc` | `asc` `desc` |
| `status` | All | `ACTIVE` `BLOCKED` |
| `isLive` | All | `true` `false` |
| `search` | None | Matches channel name or handle, up to 100 characters |

Unknown values for `sortBy`, `order`, `status` and `isLive` are ignored.

> **Known issue:** `sortBy` also accepts `subscribers` and `scheduledLives`, but no stored field has those names, so the list is not really sorted by them.

**200**

```json
{
  "status": "success",
  "message": "Channels fetched successfully",
  "data": {
    "pagination": { "page": 1, "limit": 10, "totalPages": 1 },
    "channels": [
      {
        "channelId": "jees_live",
        "channelName": "Jees Live",
        "subscribersCount": 0,
        "isLive": false,
        "status": "ACTIVE"
      }
    ]
  }
}
```

---

## GET /api/admin/channels/:id

Returns any channel, including blocked ones. **Scope:** `ADMIN:READ`.

**200:** `data` is a [channel object](#channel-object) plus the field below. The message is `Channel fetched successfuly`.

| Field | Type | Notes |
| --- | --- | --- |
| `walletBalance` | number | The **owner's** wallet balance in **paisa** (`50000` = ₹500.00). `0` when the owner has no wallet yet. Only this endpoint returns it |

The balance belongs to the user, so two channels of the same owner show the same amount. Channel earnings are not recorded yet, so there is no `totalEarnings` field.

| Status | Message |
| --- | --- |
| 400 | `Channel not exists` |

---

## PATCH /api/admin/channels/:id/status

Blocks or activates a channel. **Scope:** `ADMIN:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `status` | string | Yes | `ACTIVE` `BLOCKED` |

**200**

```json
{
  "status": "success",
  "message": "Channel status changed successfully"
}
```

| Status | Message |
| --- | --- |
| 400 | `Channel not exists` |
| 400 | `Wrong channel status entered` |

---

## Code map

| Part | Location |
| --- | --- |
| Create and list | [user.channel.controller.ts](../../src/modules/channels/presentation/controller/user.channel.controller.ts) |
| Owner's channel | [channel.controller.ts](../../src/modules/channels/presentation/controller/channel.controller.ts) |
| Admin endpoints | [admin.channel.controller.ts](../../src/modules/channels/presentation/controller/admin.channel.controller.ts) |
| DTOs | [presentation/dto](../../src/modules/channels/presentation/dto) |
| Use cases | [application/usecase](../../src/modules/channels/application/usecase) |
| Channel guards | [infrastructure/guards](../../src/modules/channels/infrastructure/guards) |
| Response mapping | [channel.mappers.ts](../../src/modules/channels/presentation/mappers/channel.mappers.ts) |
