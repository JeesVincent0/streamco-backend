# Live module

Scheduling and cancelling lives, the channel calendar, and the list of lives advertisers can look at. Starting a stream is not implemented yet. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose |
| --- | --- | --- |
| POST | [`/api/live/:id/schedule`](#post-apiliveidschedule) | Schedule a live |
| GET | [`/api/live/:id/month`](#get-apiliveidmonth) | Lives per day in a month |
| GET | [`/api/live/:id/day`](#get-apiliveidday) | Lives on one day |
| GET | [`/api/live/scheduled/:id`](#get-apilivescheduledid) | Scheduled and cancelled lives |
| PATCH | [`/api/live/scheduled/:id/:id2`](#patch-apilivescheduledidid2) | Cancel a scheduled live |
| GET | [`/api/advertiser/scheduled-live`](#get-apiadvertiserscheduled-live) | Lives open to advertisers |

## Access for `/api/live` endpoints

`:id` is the **`channelId` handle**, such as `jees_live`.

**Guards:** `AccessTokenGuard`, `ActiveUserGuard`, `IsChannelActiveGuard`. All five can return:

| Status | Message or code | Meaning |
| --- | --- | --- |
| 400 | `Use another channel ID` | The channel does not exist |
| 403 | code `CHANNEL_BLOCKED` | The channel is not active |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` | The account is not active |

> **Known issue:** these endpoints do not check that the channel belongs to the signed-in user, and cancelling does not check that the live belongs to the channel. `ScopeGuard` is also missing, so the `@Scopes` on them have no effect.

## Rules after scheduling

- **Auto-cancel:** a live that is still `SCHEDULED` 10 minutes after its start time becomes `CANCELLED`.
- **Auction:** only a live scheduled at least 3 hours ahead gets an auction. It opens 1 hour after the live is created and closes 1 hour before the live starts. Other lives are never shown to advertisers.

---

## POST /api/live/:id/schedule

Schedules a live on a channel.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `title` | string | Yes | Not empty |
| `description` | string | Yes | Can be `""` |
| `visibility` | string | Yes | `PUBLIC` `PRIVATE` `UNLISTED`, see the note |
| `categoryId` | string | Yes | ID of an `ACTIVE` [category](category.md#get-apiadmincategories) |
| `date` | string | Yes | `YYYY-MM-DD` |
| `time` | string | Yes | `HH:mm` |
| `scheduledAt` | string | Yes | ISO date and time with time zone, in the future |
| `duration` | string | Yes | `HH:mm`, from `00:00` to `99:59` |
| `thumbnail` | string | Yes | [Base64 data URI](README.md#images) |

```json
{
  "title": "Build a chat app",
  "description": "Live coding with NestJS",
  "visibility": "PUBLIC",
  "categoryId": "0b7e5c12-8a44-4d0e-b6f3-91c7d2e8a530",
  "date": "2026-01-20",
  "time": "20:00",
  "scheduledAt": "2026-01-20T14:30:00.000Z",
  "duration": "01:30",
  "thumbnail": "data:image/png;base64,iVBORw0..."
}
```

**Only `scheduledAt` sets the start time.** `date` and `time` must be valid but are not used. Build `scheduledAt` from the user's local choice:

```ts
const scheduledAt = new Date(`${date}T${time}`).toISOString();
```

**200**

```json
{ "status": "success", "message": "Scheduled live successfully" }
```

| Status | Message | Meaning |
| --- | --- | --- |
| 400 | `Selected category is blocked choose another one` | The category is blocked or does not exist |
| 400 | `Scheduled time must be in the future` | |
| 400 | `Time slot already booked` | Overlaps another scheduled live on this channel |
| 400 | `Invalid base64 string provided` | Bad thumbnail |
| 400 | `Only image files are allowed!` | Wrong thumbnail type |
| 500 | `Internal server error` | `duration` is not `HH:mm`. Validate it in the frontend |

> **Known issue:** `visibility` is validated but not saved. Every live is stored as `PUBLIC`.

---

## GET /api/live/:id/month

Number of `SCHEDULED` lives per day, for calendar badges.

| Query | Required | Values |
| --- | --- | --- |
| `year` | Yes | Such as `2026` |
| `month` | Yes | `1` to `12` (January is 1, unlike JavaScript's `getMonth()`) |

**200.** Days with no lives are left out.

```json
{
  "status": "success",
  "message": "Monthly lives data fetched successfully",
  "data": [
    { "date": "2026-01-20", "count": 2 },
    { "date": "2026-01-24", "count": 1 }
  ]
}
```

Each `date` is a UTC day, so a live near midnight can appear on a different day than in the user's time zone.

---

## GET /api/live/:id/day

`SCHEDULED` lives on one day.

| Query | Required | Values |
| --- | --- | --- |
| `date` | Yes | Such as `2026-01-20`. An invalid date causes a 500 |

**200.** The message is the same as the month endpoint.

```json
{
  "status": "success",
  "message": "Monthly lives data fetched successfully",
  "data": [
    {
      "id": "c2d9f7a1-5e36-4b82-a0d4-7f13e6b8c925",
      "title": "Build a chat app",
      "status": "SCHEDULED",
      "scheduleAt": "2026-01-20T14:30:00.000Z",
      "thumbnailUrl": "https://res.cloudinary.com/...",
      "expectedEndAt": "2026-01-20T16:00:00.000Z"
    }
  ]
}
```

- The start time field is `scheduleAt` here, but `scheduledAt` everywhere else.
- The day starts and ends at midnight in the **server's** time zone.
- **Known issue:** `thumbnailUrl` is the stored URL, not a signed one, so the image does not load.

---

## GET /api/live/scheduled/:id

Scheduled and cancelled lives of a channel, as a paged list.

| Query | Required | Default | Values |
| --- | --- | --- | --- |
| `page` | **Yes** | | 1 or more |
| `limit` | **Yes** | | 1 or more |
| `sortBy` | No | `createdAt` | `createdAt` `scheduledAt` `title` |
| `order` | No | `desc` | `asc` `desc` |
| `status` | No | Both | `SCHEDULED` `CANCELLED` |
| `search` | No | None | Matches the title |

An empty `status` or `search` is ignored. An empty `sortBy` or `order` fails validation.

**200**

```json
{
  "status": "success",
  "message": "Scheduled live fetched successfully",
  "data": {
    "scheduledLives": [
      {
        "id": "c2d9f7a1-5e36-4b82-a0d4-7f13e6b8c925",
        "title": "Build a chat app",
        "status": "SCHEDULED",
        "scheduledAt": "2026-01-20T14:30:00.000Z"
      }
    ],
    "pagination": { "page": 1, "limit": 10, "totalPages": 1 }
  }
}
```

---

## PATCH /api/live/scheduled/:id/:id2

Cancels a scheduled live. Blocked by CORS in the browser, see the [known issue](README.md#calling-from-the-browser).

| Param | Meaning |
| --- | --- |
| `id` | `channelId` handle |
| `id2` | Live ID |

**Body:** none.

**200**

```json
{
  "status": "success",
  "message": "Scheduled live status changed successfully"
}
```

| Status | Message |
| --- | --- |
| 400 | `Scheduled live not found` |

Cancelling a live that is already cancelled also returns 200.

---

## GET /api/advertiser/scheduled-live

Upcoming lives from all channels that have an [auction](#rules-after-scheduling). For the advertiser dashboard.

**Guards:** `AccessTokenGuard`, `ScopeGuard`, `ActiveUserGuard`. **Scope:** `USER:READ`. Normal users can call it too, because both roles have the same scopes.

| Query | Required | Default | Values |
| --- | --- | --- | --- |
| `page` | **Yes** | | 1 or more |
| `limit` | **Yes** | | 1 or more |
| `sortBy` | No | `createdAt` | `createdAt` `scheduledAt` `title` |
| `order` | No | `desc` | `asc` `desc` |
| `isAuctionStarted` | No | All | `true`: auction open now. `false`: auction not open yet |
| `search` | No | None | Matches title or description |

`sortBy` also accepts `category`, but no stored field has that name, so the list is not really sorted by it.

**200**

```json
{
  "status": "success",
  "message": "Scheduled live fetched successfully",
  "data": {
    "scheduledLives": [
      {
        "id": "c2d9f7a1-5e36-4b82-a0d4-7f13e6b8c925",
        "title": "Build a chat app",
        "category": "Gaming",
        "scheduledAt": "2026-01-20T14:30:00.000Z",
        "channelName": "Jees Live",
        "isAuctionRunning": true
      }
    ],
    "pagination": { "page": 1, "limit": 10, "totalPages": 1 }
  }
}
```

Use the live's `id` to open its [auction analytics](analytics.md).

---

## Code map

| Part | Location |
| --- | --- |
| Channel endpoints | [channel-live.controller.ts](../../src/modules/live/presentation/controllers/channel-live.controller.ts) |
| Advertiser endpoint | [advertiser-live.controller.ts](../../src/modules/live/presentation/controllers/advertiser-live.controller.ts) |
| DTOs | [presentation/dto](../../src/modules/live/presentation/dto) |
| Use cases | [application/usecase](../../src/modules/live/application/usecase) |
| Auction window | `setAuction()` in [live.entity.ts](../../src/modules/live/domain/entity/live.entity.ts) |
| Auto-cancel job | [infrastructure/queue](../../src/modules/live/infrastructure/queue) |
| Queries | [live.repository.ts](../../src/modules/live/infrastructure/repository/live.repository.ts) |
