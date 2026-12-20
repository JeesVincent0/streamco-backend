# Category module

Categories that a live stream can belong to. Shared rules and error shapes are in the [API overview](README.md).

| Method | Path | Purpose | Scope |
| --- | --- | --- | --- |
| GET | [`/api/admin/categories`](#get-apiadmincategories) | List categories | None |
| POST | [`/api/admin/categories/create`](#post-apiadmincategoriescreate) | Create a category | `ADMIN:WRITE` |
| POST | [`/api/admin/categories/:id/status`](#post-apiadmincategoriesidstatus) | Block or activate a category | `ADMIN:WRITE` |

Every endpoint uses `AccessTokenGuard` and `ScopeGuard`.

---

## GET /api/admin/categories

Lists categories. **Scope:** none. Despite the `/admin` path, any signed-in user can call it, so use it to fill the category dropdown when scheduling a live. Pass `status=ACTIVE` there, because blocked categories are rejected.

| Query | Default | Values |
| --- | --- | --- |
| `page` | 1 | 1 or more |
| `limit` | 10 | 1 or more |
| `sortBy` | `createdAt` | `name` `slug` `liveCount` `scheduledLiveCount` `all` (same as the default) |
| `order` | `desc` | `asc` `desc` |
| `status` | All | `ACTIVE` `BLOCKED` `all` |
| `search` | None | Matches name or slug, up to 100 characters |

Only `search` is validated, and query names not listed here are rejected. A bad `page` or `limit` can cause a 500.

**200**

```json
{
  "status": "success",
  "message": "Categories retrieved successfully",
  "data": {
    "categories": [
      {
        "id": "0b7e5c12-8a44-4d0e-b6f3-91c7d2e8a530",
        "name": "Gaming",
        "status": "ACTIVE"
      }
    ],
    "pagination": { "page": 1, "limit": 10, "totalPages": 1 }
  }
}
```

- `slug` and `description` are not returned.
- `liveCount` and `scheduledLiveCount` are part of the response type, but nothing sets them yet, so they are missing. Read them as `category.liveCount ?? 0`. Sorting by them has no real effect for the same reason.

---

## POST /api/admin/categories/create

Creates a category. **Scope:** `ADMIN:WRITE`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `name` | string | Yes | Up to 30 characters, spaces at the ends are removed |
| `slug` | string | Yes | 2 to 30 characters: `a-z`, `0-9`, `-`. Must be unique |
| `description` | string | No | Up to 500 characters |
| `status` | string | Yes | `ACTIVE` `BLOCKED` |

```json
{
  "name": "Just Chatting",
  "slug": "just-chatting",
  "description": "Talk with your viewers",
  "status": "ACTIVE"
}
```

**200**

```json
{ "status": "success", "message": "Category created successfully" }
```

| Status | Message |
| --- | --- |
| 400 | `User another slug` (the slug is taken) |
| 500 | The slug has fewer than 2 characters after hyphens at the ends are removed |

---

## POST /api/admin/categories/:id/status

Blocks or activates a category. **Scope:** `ADMIN:WRITE`.

| Param | Meaning |
| --- | --- |
| `id` | Category ID |

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `status` | string | Yes | `ACTIVE` `BLOCKED` |

**204** with no body.

| Status | Message |
| --- | --- |
| 400 | `Status must be one of: ACTIVE, BLOCKED` (in an array) |
| 400 | `Category not found` |

A blocked category cannot be used for new lives, and [auction analytics](analytics.md) stops working for lives already in it.

---

## Code map

| Part | Location |
| --- | --- |
| Endpoints | [category.controller.ts](../../src/modules/category/presentation/controllers/category.controller.ts) |
| DTOs | [presentation/dto](../../src/modules/category/presentation/dto) |
| Use cases | [application/usecase](../../src/modules/category/application/usecase) |
| List query | [get-all-categories.impl.ts](../../src/modules/category/infrastructure/repositories/get-all-categories.impl.ts) |
| Slug rules | [slug.vo.ts](../../src/modules/category/domain/value-objects/slug.vo.ts) |
