# Analytics module

Data an advertiser sees before bidding on a live. Placing bids is not implemented yet. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose |
| --- | --- | --- |
| GET | [`/api/advertiser/scheduled-live/:id/auction-analytics`](#get-apiadvertiserscheduled-liveidauction-analytics) | Auction analytics for one live |

---

## GET /api/advertiser/scheduled-live/:id/auction-analytics

**Guards:** `AccessTokenGuard`, `ActiveUserGuard`, `ScopeGuard`. **Scope:** `USER:READ`. Normal users can call it too, because both roles have the same scopes.

| Param | Meaning |
| --- | --- |
| `id` | Live ID, from [`GET /api/advertiser/scheduled-live`](live.md#get-apiadvertiserscheduled-live) |

**200**

```json
{
  "status": "success",
  "message": "Auction analytics data fetched successfully",
  "data": {
    "id": "c2d9f7a1-5e36-4b82-a0d4-7f13e6b8c925",
    "title": "Build a chat app",
    "category": "Gaming",
    "date": "2026-01-20T14:30:00.000Z",
    "duration": "01:30",
    "channelName": "Jees Live",
    "subscribers": 0,
    "profileImageUrl": "https://res.cloudinary.com/...",
    "thumbnailUrl": "https://res.cloudinary.com/...",
    "avgBidPrice": 84500,
    "avgViewers": 53485,
    "liveSubscribedChannel": 0,
    "lastSponsor": "Kalyan Silks"
  }
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `date` | string | Start time of the live |
| `duration` | string | Planned length, `HH:mm` |
| `subscribers` | number | The channel's subscriber count |
| `profileImageUrl`, `thumbnailUrl` | string | Signed URLs |
| `avgBidPrice`, `avgViewers`, `liveSubscribedChannel`, `lastSponsor` | number, number, number, string | **Placeholders.** The same fixed values for every live, not real data |

| Status | Message or code | Meaning |
| --- | --- | --- |
| 400 | `Live is cancelled` | The live does not exist, is not `SCHEDULED`, or has no [auction](live.md#rules-after-scheduling) |
| 400 | `Something went wrong, try again after some times` | The category is blocked or missing, or the channel is missing |
| 400 | `Invalid Cloudinary URL provided` | The channel has no profile image (known issue) |
| 403 | code `USER_SUSPENDED` or `USER_NOT_EXISTS` | The account is not active |

---

## Code map

| Part | Location |
| --- | --- |
| Endpoint | [advertiser.controller.ts](../../src/modules/analytics/presentation/controllers/advertiser.controller.ts) |
| Use case | [get-auction-analytics.usecase.ts](../../src/modules/analytics/application/usecases/get-auction-analytics.usecase.ts) |
| Response mapping and placeholder values | [advertiser-analytics-reponse.mappers.ts](../../src/modules/analytics/application/mappers/advertiser-analytics-reponse.mappers.ts) |
