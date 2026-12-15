# AGENTS.md — Streamco Server

This guide describes the repository as it exists today. Keep it current when modules, runtime wiring, or development commands change. Prefer confirming behavior in source over relying on the older high-level description in `README.md`.

## Repository at a glance

- NestJS modular monolith written in TypeScript (Node.js, Nest 11).
- Main application source is under `src/` (about 562 TypeScript files at the time this guide was written).
- Persistence uses MongoDB/Mongoose. Redis supports cache/token blacklist behavior and BullMQ jobs. Mail, password hashing, OAuth, and media storage integrate through Nodemailer, bcrypt, Passport/Google, and Cloudinary.
- Main product areas currently implemented: authentication/security, user profiles/admin user operations, categories, channels, scheduled live streams, and advertiser analytics.
- `README.md` describes several unimplemented or differently named modules (such as ads, auctions, admin, livestream). Treat the actual `src/modules/` tree as authoritative. Analytics exists, but a complete bid/auction feature module is not present in this repository snapshot.
- No test files were found under the configured source test patterns during this repository review.

## Project layout

```text
src/
  app.module.ts                 Root module and global response interceptor
  main.ts                       HTTP bootstrap, middleware, validation, prefix
  modules/
    auth/                       Signup/signin, OTP, OAuth, reset, refresh/logout
    auth-security/              JWT services, token blacklist, guards/scopes
    user/                       User domain, persistence, profile and admin APIs
    category/                   Category domain and admin APIs
    channels/                   Channel domain and user/admin APIs
    live/                       Scheduling, calendar queries, cancellation queue
    analytics/                  Advertiser-facing scheduled-live analytics
    payments/                   Payment records (created as PENDING)
  shared/
    application/                Cross-module use cases, ports, tokens
    constants/                  Route, error, success, and logging constants
    domain/                     Shared policies and domain services
    errors/ filters/ guards/    HTTP error mapping and shared authorization
    infrastructure/             Mongo, Redis, storage, mail, OTP, hashing
    logger/                     Logger interface and implementation
    interceptors/               Success response transformation
```

Each feature module generally follows a ports-and-adapters / clean architecture layout:

- `domain/`: entities, enums, value objects, rules, and domain services. Keep framework and persistence concerns out of domain logic.
- `application/`: use cases, input/output models, ports, and DI tokens. Put business orchestration here and depend on interfaces/ports.
- `infrastructure/`: Mongoose schemas and repository implementations, external service adapters, guards, queues, and mapping to/from persistence.
- `presentation/`: Nest controllers, request DTOs, guards/decorators, and response mapping.
- `providers/`, `provider/`, or module-local provider files: bind tokens to use cases/adapters using Nest providers. Naming is inconsistent between modules; follow local conventions unless a cleanup is part of the requested change.
- `index.ts` files are commonly used as barrel exports. Check a module's barrel before importing deep paths, and do not add cyclic barrel exports.

## Application startup and global behavior

- `src/main.ts` creates `AppModule`, installs JSON and URL-encoded body parsers with 50 MB limits, cookie parsing, CORS for `http://localhost:3000` with credentials, request logging, `AppExceptionFilter`, and a global `ValidationPipe`.
- The validation pipe uses `whitelist: true`, `forbidNonWhitelisted: true`, and `transform: true`. DTOs should use `class-validator` decorators and correct types; unexpected request properties are rejected.
- All HTTP routes receive the global `/api` prefix. Health check is `GET /api/health/redis`.
- `TransformResponseInterceptor` is registered globally through `APP_INTERCEPTOR`, but only wraps responses for handlers that carry the `@ResponseMessage(...)` metadata. The wrapper shape is `{ status: 'success', message, data? }`.
- `AppExceptionFilter` catches `AppError` and emits `{ statusCode, message, data }`. Other Nest exceptions are left to Nest's standard handling. `GlobalExceptionFilter` exists but is not the filter registered by `main.ts`.
- Root module imports `ConfigModule` globally, Mongo, logger, then auth, user, category, channels, live, analytics, and payments modules.
- `@/*` is a TypeScript path alias for `src/*` (configured in `tsconfig.json`).

## Feature/module responsibilities

### `auth`

Owns signup and confirmation flows for standard users and advertisers, signin/admin signin, signout, Google OAuth, OTP generation/verification/resend, password reset, refresh-token flow, and refresh-token persistence. Controllers live under `src/modules/auth/presentation/controller/`; application orchestration is in `application/use-cases/`. It delegates user creation and user persistence to the user module, and token validation/signing to `auth-security`.

### `auth-security`

Owns token service abstractions and JWT implementation, Redis-backed blacklisting, access/refresh/reset-password guards, and scope metadata/guard. Guards are consumed by feature controllers. When adding protected routes, inspect existing guard order and scope conventions; authentication, active-account status, resource ownership/activity, and role/scope are separate checks in this codebase.

### `user`

Owns base user and role-specific user entities, Mongoose discriminator setup, user persistence, user existence checks, profile update use cases, avatar storage integration, email-update OTP verification, and admin user list/status operations. User schema discriminators use role values. Controllers are `user/presentation/controller/user.controller.ts` and `admin.controller.ts`.

### `category`

Owns category entities/status/slug value object, Mongoose schema/repository, query repository, and category-check adapter used by live scheduling. Its controller is admin-oriented (`admin/categories`). Category status changes and category validation must continue to use domain/application ports rather than querying Mongoose from controllers.

### `channels`

Owns channel entity/status, Mongoose schema/repositories, channel creation and browsing, base-channel lookup, image updates, admin listing/status changes, and channel ownership/activity guards. It depends on user and storage modules. Routes are divided among `channel.controller.ts`, `user.channel.controller.ts`, and `admin.channel.controller.ts`.

### `live`

Owns live scheduling, monthly/day calendar queries, scheduled-live lookup/cancellation, advertiser scheduled-live listing, time/duration value objects, Mongoose persistence, and delayed automatic cancellation. Scheduling coordinates the live repository, category checker, storage, logger, and queue ports. BullMQ queue name is `live-queue`; worker concurrency is 5. Automatic cancellation is scheduled for ten minutes after the scheduled start. Queue infrastructure is under `live/infrastructure/queue/`.

### `analytics`

Currently exposes advertiser auction analytics via `AdvertiserAnalyticsController` and `GetAuctionAnalyticsUsecase`. The use case composes live, channel, category, and storage ports. Do not infer from the “auction analytics” name that bid placement/auction settlement modules exist here.

### `payments`

Owns the payment entity, `PaymentGateway`/`PaymentStatus` enums, `Amount` value object (positive integer, in paisa), and the `payments` collection. `CreatePaymentUsecase` only stores a `PENDING` record for the signed-in user; no gateway (Razorpay/Stripe) is called yet. Add new gateways in `payments/domain/enums/payment-gateway.enum.ts`.

## API and authorization map

All paths below are relative to `/api`; combine decorator paths/constants in the controller to determine exact route spelling. Controllers are the source of truth.

- `auth`: signup (`signup/user`, `signup/advertiser`, `signup/confirm`), signin (`signin`, `admin/signin`), logout, Google OAuth and callback, OTP (`auth/otp/generate|verify|resend`), refresh token, reset-password verification and reset.
- `user`: base/profile fetch, email/basic/social-link/avatar updates, and OTP verification for email update. User routes use access-token and scope guards.
- `admin/users`: list users and update user status; access-token and scope guards.
- `admin/categories`: create/list categories and change category status; access-token and scope guards.
- Channel routes: base channel lookup, channel create/list, and admin list/detail/status operations. User routes use access-token/scope guards; channel activity/ownership checks apply to relevant routes.
- Live routes: channel live scheduling, month/day queries, scheduled-live lookup/cancellation; advertiser scheduled-live list. Routes use access-token, active-user, scope, and/or channel-active checks according to controller.
- Advertiser analytics: auction analytics endpoint; access-token, active-user, and scope guards.
- `payments`: `POST payments/top-up` creates a pending payment for a wallet top-up (no wallet is credited yet); access-token, active-user, and scope (`USER:WRITE`) guards.

Before changing authorization, inspect both the controller and the actual guard implementation. Do not trust route comments alone. Keep response-message decorators/constants aligned with public response behavior.

## Dependency injection and boundaries

- Application ports are typically TypeScript interfaces; use an explicit token (`Symbol(...)` or string constant) in Nest wiring because interfaces do not exist at runtime.
- Feature provider arrays bind use-case tokens to factories/classes and bind repository/service port tokens to infrastructure implementations. Update the module imports/exports when another module needs a provider; providers are not automatically global unless their module is marked global.
- Keep controller code focused on HTTP concerns: DTO/request extraction, invoking a use case, and HTTP response/cookie/upload handling. Put orchestration and business rules in application/domain layers.
- Keep database queries in infrastructure repositories. Convert persistence documents into domain/application outputs through existing mappers where the module uses them.
- Cross-module access should use exported application/repository tokens or a narrow adapter. Avoid importing another feature's concrete Mongoose schema/repository into its domain/application layer.
- Shared infrastructure already provides logger, Redis, storage, mail, OTP, and password hashing. Check for a shared implementation before creating another adapter; note auth and shared OTP/hash/mail paths currently coexist and are not identical.

## Data and infrastructure notes

- Mongo module currently connects to the literal URI `mongodb://localhost:27017/streamco` in `src/shared/infrastructure/database/mongo/mongo.module.ts`; it does not currently read a Mongo URI from configuration.
- Redis provider reads `REDIS_HOST` and `REDIS_PORT` through `ConfigService`. `docker-compose.yml` starts Redis 7 with a required password and persistent volume; reconcile local environment/configuration when working on Redis connectivity.
- `docker-compose.yml` only defines Redis, not the API or MongoDB.
- Cloudinary and Nodemailer implementations read environment variables directly. Google strategy uses `ConfigService`; JWT secrets and some other settings are read directly from `process.env`.
- Refresh token schema has a TTL index on expiry. Token blacklisting/cached auth data use Redis.
- The shared `RedisService` JSON-serializes values and uses expiration in seconds. Maintain compatible serialization/TTL semantics when modifying cache adapters.
- Live scheduling uses BullMQ over the Redis client. Keep queue and worker job names/data shape in sync (`auto-cancel-live`, `{ liveId }`). If changing scheduled-job timing or identity, update enqueue and worker/repository behavior together.

## Environment and configuration

There is no checked-in environment example or centralized schema/validation for required settings. Relevant names observed in source/configuration include:

- `PORT` (defaults to 3001 in bootstrap)
- `REDIS_HOST`, `REDIS_PORT` (Redis client); `REDIS_PASSWORD` (compose server)
- `ACCESS_TOKEN_SECRET_KEY`, `REFRESH_TOKEN_SECRET_KEY`, `RESET_PSSWORD_TOKEN_SECRET_KEY`
- `JWT_ISSUER`, `JWT_AUDIENCE`
- Google OAuth settings consumed by the Google strategy, and `FRONTEND_BASE_URL`
- `NODEMAILER_USER`, `NODEMAILER_PASS`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- OTP policy settings: `MAX_VERIFICATION_COUNT`, `MAX_OTP_GENERATE_COUNT`, `RESEND_AFTER`

Names above reflect the code and may contain legacy spellings (for example `RESET_PSSWORD_TOKEN_SECRET_KEY`). Do not silently rename a setting without updating all consumers and deployment configuration. Never commit real credentials. If adding configuration, prefer centralized typed/validated config rather than adding more scattered unchecked environment reads.

## Style and implementation conventions

- TypeScript with Nest decorators and dependency injection; strict null checking is enabled, while `noImplicitAny` is disabled. Avoid expanding `any` usage and provide explicit return/input types for new public methods.
- ESLint uses typed TypeScript rules and Prettier; Prettier violations are errors. `no-floating-promises` and unsafe-argument checks are warnings. Preserve the current formatting in the touched module.
- DTO names, file names, and barrel conventions are inconsistent (including existing typos). Avoid broad renames unrelated to the requested work because imports and API contracts can be affected.
- Reuse shared constants for routes, errors, success messages, and log context/events where appropriate. Avoid hard-coded duplicate public messages.
- Value objects/domain rules should validate domain concepts; DTO validation should validate the HTTP boundary. Avoid putting a second inconsistent validation policy in repositories.
- Preserve existing API payloads, cookie behavior, role/scope semantics, persistence field names, and queue job contracts unless the requested change explicitly changes them.
- Keep changes focused. Update the relevant provider wiring, module exports/imports, DTOs, mappers, repository, and schema together when a feature crosses these boundaries.

## Development commands

Run from repository root:

```bash
npm install
npm run start:dev
npm run build
npm run lint
npm test
npm run test:e2e
```

- `npm run start:dev` starts Nest in watch mode; runtime dependencies (MongoDB, Redis, OAuth/mail/storage settings) need to be configured separately.
- `npm run build` runs `nest build`.
- `npm run lint` runs ESLint with `--fix`, so it modifies files. Review the resulting diff before accepting it.
- `npm run format` also writes formatting changes.
- Jest is configured with `rootDir: src`, `*.spec.ts`, and `ts-jest`. The package declares test scripts, but no tests were present in this repository snapshot at review time.
- Do not claim tests or runtime checks passed unless they were actually run and their result was observed.

## Change workflow for coding agents

1. Read the relevant controller, DTO, use case, port, provider, module, repository/schema, mapper, guards, and shared constants before editing. Trace the token wiring end-to-end.
2. For a new HTTP feature, add/adjust DTO validation and controller, application input/output and use-case port, use case, provider binding, and module registration. Add repository/schema/mapping only if persistence is needed.
3. For a persistence change, inspect existing documents and query/update patterns, indexes, timestamps, discriminators, and domain mappers. Keep public response objects free of persistence-only fields.
4. For protected routes, determine required authentication, active status, role/scope, and resource ownership/activity checks from existing guards and controller behavior.
5. For queue/cache changes, check producers and consumers, Redis configuration, TTL/data shape, and lifecycle cleanup.
6. Review `git diff` for unintended edits, formatting churn, secrets, changed route/payload contracts, and stale imports. Run only the checks appropriate to the task and report exactly what was/was not run.

## Known repository caveats

- README project tree and environment sample do not match the current source tree/runtime settings.
- MongoDB URI is currently hard-coded; Redis Compose password/config needs to match the Redis client configuration.
- CORS currently allows only `http://localhost:3000`; the body parser allows payloads up to 50 MB.
- Environment access is split between `ConfigService` and direct `process.env` reads, and required settings are not centrally validated.
- There are duplicate shared/auth implementations for some OTP, mail, and password-hashing concerns; inspect module wiring before changing one.
- `GlobalExceptionFilter` exists but is not registered at bootstrap; do not assume it defines current API error formatting.
- No test suite was found in the source tree at review time, despite Jest scripts and dependencies being configured.

