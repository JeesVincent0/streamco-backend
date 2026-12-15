# Health

A check for developers and monitoring. The frontend does not need it.

---

## GET /api/health/redis

Reports whether the server can reach Redis. **Access:** public.

**200**, without the usual wrapper:

```json
{ "service": "redis", "status": "up" }
```

> **Known issue:** when Redis is unreachable, the request usually waits for the connection to come back instead of returning `"status": "down"`. Set a timeout on the monitoring side and treat a timeout as down.

There is no health check for MongoDB.

---

## Code map

| Part | Location |
| --- | --- |
| Endpoint | [health.controller.ts](../../src/shared/health/health.controller.ts) |
| Redis client | [redis.service.ts](../../src/shared/infrastructure/cache/redis.service.ts) |
