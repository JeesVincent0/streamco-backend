## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update src` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Streamco server guidance

- Read `AGENTS.md` before changing this repository. It is the detailed source of truth for the current modules, runtime wiring, authorization, persistence, and development commands.
- Keep changes focused and follow the feature module's existing domain, application, infrastructure, and presentation boundaries.
- Preserve API routes and payloads, cookie behavior, role and scope checks, persistence field names, and queue contracts unless the task explicitly changes them.
- Do not assume the README describes the current implementation; confirm behavior in `src/`.
- `npm run build` is the repository build command. `npm run lint` and `npm run format` modify files, so inspect their diff before accepting those changes.

## API documentation

`docs/api/` documents every endpoint for frontend and backend developers: one file per module, plus `README.md` for shared rules. Keep it in step with the code.

- Update it in the same change whenever you add, change or remove an endpoint. That includes its path, guards or scopes, request fields, validation, response, error messages, cookies and enum values.
- **New or changed endpoint:** edit `docs/api/<module>.md` (the table at the top and the endpoint's own section) and the "All endpoints" table in `docs/api/README.md`.
- **New module:** create `docs/api/<module>.md` with the same layout as the existing files, and add it to the module table in `docs/api/README.md`.
- **Shared behavior** (auth, cookies, CORS, response or error format, pagination, enums): edit `docs/api/README.md`.
- **Fixed a documented problem:** remove its "Known issue" note.
- Document what the code does, not what it should do. Copy messages exactly, use simple English, and never put real secrets or user data in examples.

## How this codebase is built

NestJS 11 modular monolith, ports-and-adapters per feature. A request flows:

`Controller (DTO, guards) -> use case (plain class, behind an interface + Symbol token) -> repository port -> Mongoose implementation -> mapper -> domain entity`

**Reference code to copy from:** `src/modules/live` has the newest conventions (ports split into `in`/`out`, `@ResponseMessage`, `ROUTES` constants, queue). `src/modules/analytics` shows a use case composing other modules. `category` is the smallest complete CRUD module, but uses the legacy response style (see below). `auth` is not a template.

### Layout for a new module

```text
src/modules/<feature>/
  domain/         entity/  enums/  value-objects/  interfaces/ (create + restore props)
  application/    inputs/  outputs/  mappers/  usecase/  tokens.ts
                  ports/in/  (use-case interfaces)   ports/out/  (repo, queue, adapter interfaces)
  infrastructure/ schema/  mappers/  repository/  (queue/, adapters/, guards/ if needed)
  presentation/   controllers/  dto/  (mappers/ if needed)
  providers/      one provider array per audience, e.g. channel-live.providers.ts
  <feature>.module.ts
```

Each folder has an `index.ts` barrel (`export * from './x'`); add new files to it. Older modules vary (`token.ts`, `provider/`, `output/`, `controller/`, `use-cases/`): follow the module you are in and do not rename.

### Adding an endpoint: checklist

1. Constants: `ROUTES`, `SUCCESS_MESSAGE`, `ERROR_MESSAGES`, `LOG_EVENTS` in `src/shared/constants/`.
2. `inputs/`, `outputs/`, `ports/in/<name>.usecase.port.ts`, and a token in `tokens.ts`: `Symbol('I<Name>Usecase')`.
3. Use case class; extend the repository port and implementation if needed.
4. Entry in the provider array (`useFactory` + `inject`).
5. DTO, then the controller method.
6. New module only: register it in `src/app.module.ts`; export only tokens other modules need.
7. Verify with `npx tsc --noEmit -p tsconfig.json` and `npx eslint <changed files>` (no `--fix`), then `graphify update src`.
8. Update `docs/api/` (see [API documentation](#api-documentation)). The endpoint is not finished until this is done.

### Templates

Use case: no Nest decorators, private fields prefixed `_`, one public `execute(input)`.

```ts
export class CancelThingUsecase implements ICancelThingUsecase {
  constructor(
    private readonly _thingRepo: IThingRepo,
    private readonly _logger: ILogger,
  ) {}

  async execute(input: ICancelThingInput): Promise<void> {
    const thing = await this._thingRepo.findById(input.thingId);
    if (!thing) throw new BadRequestError(ERROR_MESSAGES.THING_NOT_FOUND);
    thing.cancel(); // rules live on the entity
    await this._thingRepo.save(thing);
    this._logger.log({ event: LOG_EVENTS.THING_CANCELLED, context: 'CancelThingUsecase', thingId: thing.id });
  }
}
```

Providers: use cases via `useFactory` (argument order must match `inject`; TypeScript will not catch a mismatch), adapters via `useClass`.

```ts
export const thingProviders: Provider[] = [
  {
    provide: CANCEL_THING_USE_CASE_TOKEN,
    useFactory: (repo: IThingRepo, logger: ILogger) => new CancelThingUsecase(repo, logger),
    inject: [THING_REPOSITORY_TOKEN, LOGGER_TOKEN],
  },
  { provide: THING_REPOSITORY_TOKEN, useClass: ThingRepositoryMongooseImpl },
];
```

Controller: inject by token, pass DTO fields explicitly, return bare data.

```ts
@Controller(ROUTES.THING.ROOT)
@UseGuards(AccessTokenGuard, ActiveUserGuard, ScopeGuard)
export class ThingController {
  constructor(
    @Inject(CANCEL_THING_USE_CASE_TOKEN)
    private readonly _cancelThing: ICancelThingUsecase,
  ) {}

  @Patch(ROUTES.COMMON.ID)
  @HttpCode(HttpStatus.OK)
  @Scopes(SCOPE.USER_WRITE)
  @ResponseMessage(SUCCESS_MESSAGE.THING_CANCELLED_SUCCESSFULLY)
  async cancel(@Param('id') thingId: string) {
    await this._cancelThing.execute({ thingId });
  }
}
```

In decorated classes, import injected interfaces with `import type` (or inline `type`); `isolatedModules` + `emitDecoratorMetadata` fails to compile otherwise. DTO classes must be normal imports, or validation is lost.

### Layer conventions

- **Entity**: private constructor, private `_fields` with getters, `static create()` (generates the id with `UniqueIdService.generate()` and sets defaults) and `static restore()` (rebuild from DB). Mutate through intention-named methods that call `touch()`.
- **Value object**: private constructor, `create()` validates, `getValue()`. Throw `BadRequestError` on bad input. `Duration`, `Time` and `Slug` throw plain `Error`, which reaches the client as a 500.
- **Schema**: `@Schema()` class with `@Prop({ type, ... })`, plus `SchemaFactory.createForClass`. Our own UUID is in `id` (`required, unique, index`). Always query by `{ id }`, never `_id`/`findById`. Cross-document references are plain strings; there is no `populate`.
- **Repository**: `@Injectable()`, `@InjectModel('<Name>')` with a string name matching `forFeature`. Returns entities via `Mapper.toDomain`; `save()` is `findOneAndUpdate({ id }, data, { upsert: true, returnDocument: 'after' })`.
- **Lists**: input `{ page, limit, sortBy, order, search, ...filters }`; output `{ <items>, pagination: { page, limit, totalPages } }` (`IPagination`), with `totalPages = Math.ceil(total / limit) || 1`. Search uses case-insensitive `$regex` with `escapeRegex(search)` from `@/shared/infrastructure/database/mongo/escape-regex`.
- **DTO**: must be a *class* with `class-validator` decorators. Query numbers need `@Type(() => Number)`; booleans and empty strings need `@Transform` (see `live/presentation/dto`). `GetCategoriesDto` and `GetAllUsersDto` validate only `search` and do not convert numbers; do not copy them. Every `search` field needs `@MaxLength(MAX_SEARCH_LENGTH)`.
- **Response**: use `@ResponseMessage(...)` and return data; the interceptor wraps it as `{ status, message, data }`. Legacy use cases return `{ status, message }` themselves: never combine both, or the response is double-wrapped.
- **Errors**: `BadRequestError(message, data?)` / `UnauthorizedError` from `@/shared/errors` in use cases; `AppForbiddenException(ErrorCode.X, message)` in guards when the client needs a code. Plain `Error` means a 500.
- **Images**: store the URL from `IStorageService.uploadBase64(base64, folder, filename)`. Assets are private, so responses must go through `getSignedViewUrl()` (1 hour expiry).
- **Background jobs**: copy `live/infrastructure/queue` (queue provider, queue service behind an out-port, worker using `OnModuleInit`).

### Reusing what exists

| Need | Token / class | Import from | Module to import |
| --- | --- | --- | --- |
| Auth guards, scopes | `AccessTokenGuard`, `ScopeGuard`, `Scopes` | `@/modules/auth-security/presentation` | `AuthSecurityModule` |
| `SCOPE` enum | `SCOPE` | `@/modules/auth-security/domain` | none |
| Active-user check | `ActiveUserGuard` | `@/shared/infrastructure/guards/active-user.guard` | `UserModule` |
| Channel checks | `ChannelOwnershipGuard`, `IsChannelActiveGuard` | `@/modules/channels/infrastructure/guards` | `ChannelModule` |
| Users | `USER_REPOSITORY_PORT` | `@/modules/user/application/ports` | `UserModule` |
| Channels | `CHANNEL_REPO_TOKEN` | `@/modules/channels/application/token` | `ChannelModule` |
| Categories | `CATEGORY_REPO_TOKEN` | `@/modules/category/application/token` | `CategoryModule` |
| Lives | `LIVE_REPOSITORY_TOKEN` | `@/modules/live/application/tokens` | `LiveModule` |
| Credit a wallet once | `WALLET_CREDIT_PORT_TOKEN` | `@/modules/payments/application/tokens` | `WalletModule` |
| Record a wallet top-up in the ledger | `WALLET_TOP_UP_LEDGER_PORT_TOKEN` | `@/modules/payments/application/tokens` | `LedgerModule` |
| Record a money movement, read a ledger balance, list an account's entries | `POST_LEDGER_TRANSACTION_USE_CASE_TOKEN`, `GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN`, `GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN` | `@/modules/ledger/application/tokens` | `LedgerModule` |
| Channel owner's wallet balance (admin only) | `OWNER_WALLET_BALANCE_PORT_TOKEN` | `@/modules/channels/application/token` | `WalletModule` |
| Auth cookie options | `authCookieOptions`, `COOKIE_MAX_AGE` | `@/shared/cookies` | none |
| File storage | `STORAGE_SERVICE_PORT_TOKEN` | `@/shared/infrastructure/storage/token` | `StorageModule` |
| OTP send/verify/resend | `SEND_OTP_USE_CASE`, `VERIFY_OTP_USE_CASE`, `RESEND_OTP_USE_CASE` | `@/shared/application/tokens` | `SharedModule` |
| Logger | `LOGGER_TOKEN`, `ILogger` | `@/shared/logger` | none (global) |
| Redis | `RedisService`, `REDIS_CLIENT` | `@/shared/infrastructure/cache/` | none (global) |

When module A needs a narrow check from module B, A declares the port and token, B implements and exports it (example: `CATEGORY_CHECKER_TOKEN`, declared in `live`, implemented in `category`).

### Auth facts

- JWTs are in httpOnly cookies (`accessToken`, `refreshToken`). The user id is `req.user.sub` (`RequestWithUserInterface`). Never take the acting user's id from the body.
- `AccessTokenGuard` must come first; the other guards read `req.user`.
- `@Scopes()` does nothing unless `ScopeGuard` is also in `@UseGuards`.
- Users **and** advertisers both receive only `USER:READ USER:WRITE`. `ADVERTISER_*` scopes are never issued, so requiring one locks everyone out, and no existing guard separates the two. For an advertiser-only endpoint check `req.user.role`.
- The channel guards read `params.id` as the channel's `channelId`, so that route param must be named `:id`.

### Data facts

- `Channel.channelId` is the public handle; `Channel.id` is the UUID. `Live.channelId` refers to the handle; `Live.categoryId` refers to `Category.id`.
- Model names: `User` (discriminators `USER`, `ADVERTISER` on `role`), `RefreshToken`, `Categories`, `Channel`, `Live`, `Payment`, `Wallet`, `LedgerAccount`, `LedgerTransaction`, `LedgerEntry`. `$lookup` uses collection names (`channels`, `categories`).
- The user repository's `save()` matches by **email**, not id, and rejects `ADMIN`. Change emails through `UPDATE_USER_EMAIL_PORT`.
- `save()` rewrites the whole entity (last write wins) and there are no transactions anywhere. For balances, counters or anything concurrent, add a repository method with an atomic conditional update (`$inc` with a guard in the filter) and a unique idempotency key instead of read-modify-save.

### Existing problems: do not copy, do not silently fix

Mention these if a task touches them; fix only when asked.

- `ChannelLiveController` lacks `ScopeGuard` and `ChannelOwnershipGuard`, and cancelling never checks that the live belongs to the channel. Any active user can schedule or cancel on another user's active channel.
- `RefreshTokenGuard` does not check the stored `revoked` flag, so refresh tokens still work after logout.
- `AgeRules.isValidAge` overwrites its birthday check and compares years only.
- `GetAuctionAnalyticsUsecase` output has hard-coded values (`avgBidPrice`, `avgViewers`, `lastSponsor`, `liveSubscribedChannel`) in its mapper. The analytics schemas exist but are not registered in the module.
- `OtpPolicy` uses bitwise `|` where `||` was intended for its env defaults.
- The Redis client does not send a password, while `docker-compose.yml` requires one.
