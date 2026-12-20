# Graph Report - server  (2026-12-20)

## Corpus Check
- 802 files · ~73,123 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .tsbuildinfo 1)

## Summary
- 3378 nodes · 9132 edges · 136 communities (97 shown, 39 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 384 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `faf09fa7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- BadRequestError
- Channel
- app.module.ts
- package.json
- LedgerTransaction
- wallet.repository.ts
- PaymentGateway
- .log
- logger/index.ts
- ILogger
- ledger/domain/enums/index.ts
- dependencies
- payment.providers.ts
- channels/application/ports/index.ts
- @nestjs/common
- IStorageService
- Scopes
- Live
- auth-security.module.ts
- .getChannels
- Email
- CloudinaryService
- user/domain/index.ts
- category.controller.ts
- channel.repository.ts
- razorpay.gateway.ts
- wallet-top-up.ledger.spec.ts
- create-payment.usecase.ts
- wallet.providers.ts
- Payment
- Password
- auth.module.ts
- @nestjs/mongoose
- LIVESTATUS
- get-wallet-transactions.usecase.ts
- AccessTokenPayload
- OtpVerificationDto
- RedisService
- RedisService
- signup.controller.ts
- day-lives.usecase.ts
- user.providers.ts
- RefreshToken
- Category
- BaseUser
- SucceessResType
- update-category-status.port.ts
- LedgerTransactionStatus
- ILiveRepo
- payment-test-helpers.ts
- compilerOptions
- OtpPurpose
- ChannelLiveController
- get-all-categories.impl.ts
- IPaymentGateway
- ledger-account.entity.ts
- live.repository.ts
- RegistrationController
- main.ts
- User module
- LiveAnalytics
- CreateCategoryDto
- inputs/update-user/index.ts
- Auth module
- Streamco Backend
- LedgerAccount
- AGENTS.md — Streamco Server
- @nestjs/mongoose
- live-analytics.entity.ts
- AdvertiserScheduledLivesDto
- .razorpayWebhook
- api/README.md
- update-user-email.impl.ts
- LedgerRuleError
- SCOPE
- redis
- scripts
- google-oauth.spec.ts
- ChannelAnalytics
- channel-analytics.schema.ts
- .refreshToken
- Streamco API documentation
- .resetPassword
- AdminChannelController
- live/application/inputs/index.ts
- shared/application/tokens.ts
- .googleCallBack
- Layer conventions
- live.repo.port.ts
- jest
- update-user-social-links.usecase.spec.ts
- payment.worker.queue.ts
- Live module
- UpdateBasicDto
- class-validator
- GetScheduledLivesDto
- IWalletRepo
- GetWalletTransactionsDto
- IBaseRepositoryPort
- ScheduleLiveDto
- FileLogger
- auth.md
- Channels module
- cancel-scheduled-live.usecase.ts
- SignupNormalUserDto
- get-all-categories.impl.ts
- AdminController
- get-schedule-lives.ts
- Wallet
- nest-cli.json
- SignupAdvertiserUserDto
- bullmq-live.queue.ts
- CreateChannelDto
- GetChannelsQueryDto
- Time
- SortBy
- advertiser.schema.ts
- CLAUDE.md
- tsconfig.build.json
- eslint.config.mjs
- LOGGER_TOKEN
- tokens.usecase.ts
- auth/presentation/dto/index.ts
- create-id.ts
- CreateCategoryDto
- GetChannelsQueryArgsDto
- validate-env.ts
- ErrorCode
- generat-otp.impl.ts
- create-category.port.ts
- Health
- WalletModel

## God Nodes (most connected - your core abstractions)
1. `BadRequestError` - 103 edges
2. `@nestjs/common` - 92 edges
3. `ILogger` - 83 edges
4. `Live` - 72 edges
5. `BaseUser` - 67 edges
6. `ERROR_MESSAGES` - 57 edges
7. `Email` - 56 edges
8. `Channel` - 53 edges
9. `PaymentGateway` - 46 edges
10. `UserRole` - 45 edges

## Surprising Connections (you probably didn't know these)
- `Data and infrastructure notes` --references--> `RedisService`  [INFERRED]
  AGENTS.md → src/shared/infrastructure/cache/redis.service.ts
- `Shared accounts` --references--> `SystemLedgerAccountsBootstrap`  [INFERRED]
  docs/api/ledger.md → src/modules/ledger/infrastructure/bootstrap/system-ledger-accounts.bootstrap.ts
- `The flow` --references--> `CompletePaymentUsecase`  [INFERRED]
  docs/api/payments.md → src/modules/payments/application/usecase/complete-payment.usecase.ts
- ``wallet`` --references--> `IOwnerWalletBalancePort`  [INFERRED]
  AGENTS.md → src/modules/channels/application/ports/owner-wallet-balance.port.ts
- ``wallet`` --references--> `OwnerWalletBalanceAdapter`  [INFERRED]
  AGENTS.md → src/modules/wallet/infrastructure/adapters/owner-wallet-balance.adapter.ts

## Import Cycles
- 3-file cycle: `src/modules/ledger/domain/entity/ledger-entry.entity.ts -> src/modules/ledger/domain/interfaces/index.ts -> src/modules/ledger/domain/interfaces/ledger-transaction.props.ts -> src/modules/ledger/domain/entity/ledger-entry.entity.ts`
- 4-file cycle: `src/modules/user/application/index.ts -> src/modules/user/application/use-cases/index.ts -> src/modules/user/application/use-cases/update-user/index.ts -> src/modules/user/application/use-cases/update-user/update-user-status.usecase.ts -> src/modules/user/application/index.ts`

## Communities (136 total, 39 thin omitted)

### Community 0 - "BadRequestError"
Cohesion: 0.06
Nodes (25): IRefreshAccessTokenUseCase, RefreshAccessTokenUseCase, AgeRules, VerifyPassword, createGoogleState(), decode(), GOOGLE_NONCE_COOKIE, GoogleLoginRequest (+17 more)

### Community 1 - "Channel"
Cohesion: 0.04
Nodes (13): Adding an endpoint: checklist, Data facts, Existing problems: do not copy, do not silently fix, How this codebase is built, Layout for a new module, Templates, GetChannelInput, IChannelRepo (+5 more)

### Community 2 - "app.module.ts"
Cohesion: 0.06
Nodes (20): Reusing what exists, Using the ledger from another module, AnalyticsModule, advertiserAnalyticsProvider, AuthSecurityModule, CategoryModule, OWNER_WALLET_BALANCE_PORT_TOKEN, ChannelModule (+12 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (55): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, @nestjs/cli@^11.0.0 (+47 more)

### Community 4 - "LedgerTransaction"
Cohesion: 0.07
Nodes (10): LedgerResponseMapper, ILedgerAccountRepo, ILedgerAccountTotals, ILedgerEntryRepo, ILedgerStatementLine, ILedgerStatementQuery, ILedgerTransactionRepo, LedgerEntry (+2 more)

### Community 5 - "wallet.repository.ts"
Cohesion: 0.12
Nodes (10): Code map, How the balance is kept safe, Wallet module, WalletMapper, WalletRepositoryMongooseImpl, WalletDocument, WalletSchema, duplicateKey (+2 more)

### Community 6 - "PaymentGateway"
Cohesion: 0.09
Nodes (13): GATEWAY_ACCOUNT, IGatewayCheckout, IGatewayWebhookEvent, IRecordTopUpInLedgerInput, PAYMENT_CURRENCY, PAYMENT_EXPIRY_MS, PaymentGateway, RAZORPAY (+5 more)

### Community 8 - "logger/index.ts"
Cohesion: 0.09
Nodes (12): ICompletePaymentInput, IExpirePaymentInput, IHandlePaymentWebhookInput, ICompletePaymentOutput, ICompletePaymentUsecase, IExpirePaymentUsecase, IHandlePaymentWebhookUsecase, IPaymentGatewayResolver (+4 more)

### Community 9 - "ILogger"
Cohesion: 0.04
Nodes (53): ResetPasswordInput, SigninInput, ConfirmRegistrationInput, GoogleAuthInPut, SignupAdvertiserInput, SignupNormalUserInput, SigninUseCaseOutPut, GenerateOtpUsecaseOutPut (+45 more)

### Community 10 - "ledger/domain/enums/index.ts"
Cohesion: 0.11
Nodes (20): IGetLedgerAccountStatementInput, IPostLedgerEntryInput, IPostLedgerTransactionInput, ILedgerAccountStatementOutput, ILedgerStatementLineOutput, TransactionIdentity, LedgerEntryDirection, CREDIT (+12 more)

### Community 11 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, bcrypt@^6.0.0, bullmq@^5.74.1, class-transformer@^0.5.1, class-validator@^0.14.3, cookie-parser@^1.4.7, ioredis@^5.9.2, mongoose@^9.3.3 (+20 more)

### Community 12 - "payment.providers.ts"
Cohesion: 0.15
Nodes (12): IPaymentExpiryQueue, IWalletCreditPort, IWalletTopUpLedgerPort, COMPLETE_PAYMENT_USE_CASE_TOKEN, CREATE_PAYMENT_USE_CASE_TOKEN, EXPIRE_PAYMENT_USE_CASE_TOKEN, HANDLE_PAYMENT_WEBHOOK_USE_CASE_TOKEN, PAYMENT_EXPIRY_QUEUE_TOKEN (+4 more)

### Community 13 - "channels/application/ports/index.ts"
Cohesion: 0.05
Nodes (25): GetAllChannelsUseCaseInPut, UpdateChannelImagesInput, GetAllChannelsUseCaseOutPut, UpdateChannelImagesOutput, IGetAllChannelsRepository, IGetAllChannelsUseCase, IGetChannelUseCase, IUpdateChannelImageUsecase (+17 more)

### Community 14 - "@nestjs/common"
Cohesion: 0.10
Nodes (20): Auth facts, GET /api/advertiser/scheduled-live/:id/auction-analytics, GET /api/channel/:id, Access for `/api/live` endpoints, GET /api/advertiser/scheduled-live, POST /api/payments/top-up, POST /api/payments/verify, Authorization (+12 more)

### Community 15 - "IStorageService"
Cohesion: 0.06
Nodes (19): `analytics`, AdvertiserReponseMappers, IGetAuctionAnalyticsOutput, IGetAuctionAnalyticsUsecase, GET_AUCTION_ANALYTICS_USECASE_TOKEN, GetAuctionAnalyticsUsecase, AdvertiserAnalyticsController, ChannelResponseMappers (+11 more)

### Community 16 - "Scopes"
Cohesion: 0.07
Nodes (8): Scopes(), PaymentController, VerifyPaymentDto, UserController, UpdateEmailDto, SocialLinksDto, WalletController, RequestWithUserInterface

### Community 17 - "Live"
Cohesion: 0.05
Nodes (3): Live, LiveMappers, LiveDocument

### Community 18 - "auth-security.module.ts"
Cohesion: 0.09
Nodes (7): BlacklistTokenPort, BLACKLIST_TOKEN_CACKE, TOKEN_SERVICE, RefreshTokenGuard, ResetPasswordTokenGuard, tokenProviders, UnauthorizedError

### Community 19 - ".getChannels"
Cohesion: 0.13
Nodes (5): GetChannelsInput, GetChannelsOutput, IGetChannelsUseCase, GetChannelsUsecase, UserChannelController

### Community 20 - "Email"
Cohesion: 0.04
Nodes (35): nodemailer, NodemailerService, ICheckUserExists, Advertiser, User, UserContentType, SAFE_MODE, UNRESTRICTED (+27 more)

### Community 22 - "CloudinaryService"
Cohesion: 0.21
Nodes (3): CloudinaryService, configureCloudinary(), getRequiredEnv()

### Community 23 - "user/domain/index.ts"
Cohesion: 0.06
Nodes (21): IGoogleAuthInput, GetAllUsersInput, IGetBaseUserOutput, ICreateUserWithGoogleAuthUseCase, IGetAllUsersUseCase, CreateUserWithGoogleAuthUseCase, GetAllUsersUseCase, normalizeGetUsersQuery() (+13 more)

### Community 24 - "category.controller.ts"
Cohesion: 0.16
Nodes (7): CATEGORY_REPO_TOKEN, CREATE_CATEGORY_USE_CASE_TOKEN, GET_CATEGORIES_QUERY_TOKEN, GET_CATEGORIES_USE_CASE_TOKEN, UPDATE_CATEGORY_STATUS_USE_CASE_TOKEN, CategoryCheckerImpl, categoryProviders

### Community 25 - "channel.repository.ts"
Cohesion: 0.05
Nodes (19): GetAdminChannelOutPut, GetChannelOutPut, GetChannelUseCaseOutPut, GetBaseChannelOutPut, IUpdateChannelStatusUseCase, ChannelFilterParams, PaginatedChannelsResult, UpdateChannelStatusUseCase (+11 more)

### Community 26 - "razorpay.gateway.ts"
Cohesion: 0.10
Nodes (19): @nestjs/config, GatewayPaymentState, INVALID, NOT_PAID, PAID, ICreateGatewayOrderInput, IGatewayOrder, IGatewayPaymentResult (+11 more)

### Community 27 - "wallet-top-up.ledger.spec.ts"
Cohesion: 0.11
Nodes (27): `ledger`, Top-ups, IGetLedgerAccountStatementUsecase, EnsureSystemLedgerAccountsUsecase, GetLedgerAccountStatementUsecase, PostLedgerTransactionUsecase, RecordWalletTopUpUsecase, SYSTEM_LEDGER_ACCOUNT_CODE (+19 more)

### Community 28 - "create-payment.usecase.ts"
Cohesion: 0.11
Nodes (14): ICreatePaymentInput, IVerifyPaymentInput, PaymentResponseMapper, ICreatePaymentOutput, IPaymentStatusOutput, ICreatePaymentUsecase, IVerifyPaymentUsecase, CreatePaymentUsecase (+6 more)

### Community 29 - "wallet.providers.ts"
Cohesion: 0.14
Nodes (6): GET_WALLET_TRANSACTIONS_USE_CASE_TOKEN, GET_WALLET_USE_CASE_TOKEN, WALLET_REPOSITORY_TOKEN, OwnerWalletBalanceAdapter, walletProviders, adapterWith()

### Community 30 - "Payment"
Cohesion: 0.08
Nodes (4): Payment, PaymentMapper, PaymentRepositoryMongooseImpl, PaymentDocument

### Community 31 - "Password"
Cohesion: 0.15
Nodes (4): bcrypt, BcryptPasswordHasherImpl, Password, BcryptPasswordHasherImpl

### Community 32 - "auth.module.ts"
Cohesion: 0.11
Nodes (4): @nestjs/jwt@^11.0.2, @nestjs/jwt, AuthModule, RedisModule

### Community 33 - "@nestjs/mongoose"
Cohesion: 0.12
Nodes (16): IEnsureSystemLedgerAccountsUsecase, ENSURE_SYSTEM_LEDGER_ACCOUNTS_USE_CASE_TOKEN, GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN, GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN, LEDGER_ACCOUNT_REPOSITORY_TOKEN, LEDGER_ENTRY_REPOSITORY_TOKEN, LEDGER_TRANSACTION_REPOSITORY_TOKEN, POST_LEDGER_TRANSACTION_USE_CASE_TOKEN (+8 more)

### Community 34 - "LIVESTATUS"
Cohesion: 0.10
Nodes (13): LIVESTATUS, CANCELLED, ENDED, LIVE, SCHEDULED, VISIBILITY, PRIVATE, PUBLIC (+5 more)

### Community 35 - "get-wallet-transactions.usecase.ts"
Cohesion: 0.16
Nodes (7): IGetWalletInput, WalletResponseMapper, IWalletOutput, IWalletTransactionsOutput, IGetWalletTransactionsUsecase, IGetWalletUsecase, GetWalletUsecase

### Community 36 - "AccessTokenPayload"
Cohesion: 0.11
Nodes (10): VerifyResetPasswordOtpInput, VerifyResetPasswordOtpUseCase, TokenServicePort, JwtTokenService, JwtMeta, RefreshTokenPayload, ResetPasswordPayload, VerifiedAccessTokenPayload (+2 more)

### Community 37 - "OtpVerificationDto"
Cohesion: 0.19
Nodes (3): OtpController, GenerateOtpDto, OtpVerificationDto

### Community 39 - "RedisService"
Cohesion: 0.15
Nodes (5): HealthController, REDIS_CLIENT, redisProvider, RedisService, CHACHE_REPO_TOKEN

### Community 40 - "signup.controller.ts"
Cohesion: 0.09
Nodes (26): ADMIN_SIGNIN_USE_CASE_TOKEN, AUTH_CACHED_USER_REPOSITORY_PORT_TOKEN, CONFIRM_SIGNUP_USE_CASE_TOKEN, GENERATE_OTP_USE_CASE_TOKEN, GENERATE_TOKEN_USE_CASE_TOKEN, GOOGLE_AUTH_USE_CASE_TOKEN, MAIL_SERVICE_PORT_TOKEN, OTP_SERVICE_TOKEN (+18 more)

### Community 41 - "day-lives.usecase.ts"
Cohesion: 0.20
Nodes (6): IDayLivesInput, LiveResponseMappers, IDayLiveOutput, IGetScheduledLives, IDayLivesUsecase, DayLivesUsecase

### Community 42 - "user.providers.ts"
Cohesion: 0.12
Nodes (24): CREATE_NORMAL_USER_PORT, PASSWORD_HASHER_PORT, UPDATE_USER_EMAIL_PORT, USER_REPOSITORY_PORT, CHECK_USER_EXISTS_REPO_TOKEN, CREATE_ADVERTISER_USE_CASE_TOKEN, CREATE_USER_USE_CASE_TOKEN, CREATE_USER_WITH_GOOGLE_AUTH_USE_CASE_TOKEN (+16 more)

### Community 43 - "RefreshToken"
Cohesion: 0.11
Nodes (4): RefreshTokenPort, RefreshTokenUseCase, RefreshToken, MonogodbRefreshTokenRepository

### Community 44 - "Category"
Cohesion: 0.09
Nodes (8): ICategoryRepo, Category, CATEGORY_STATUS, ACTIVE, BLOCKED, Slug, CategoryMapper, CategoryRepositoryImplMonogoDB

### Community 45 - "BaseUser"
Cohesion: 0.07
Nodes (5): IGetBaseUserUseCase, IGetUserProfileUseCase, GetBaseUserUseCase, GetUserProfileUseCase, BaseUser

### Community 46 - "SucceessResType"
Cohesion: 0.12
Nodes (13): ISignoutUseCase, SignoutUseCase, CreateChannelInput, ICreateChannelUseCase, CreateChannelUsecase, UpdateAvatarUrlType, SocialLinksInput, IUpdateUserAvatarUlrUsecase (+5 more)

### Community 47 - "update-category-status.port.ts"
Cohesion: 0.24
Nodes (3): UpdateCategoryStatusInput, IUpdateCategoryStatusUsecase, UpdateCategoryStatusUsecase

### Community 48 - "LedgerTransactionStatus"
Cohesion: 0.07
Nodes (14): IGetLedgerAccountBalanceInput, IRecordWalletTopUpInput, IEnsureSystemLedgerAccountsOutput, ILedgerAccountBalanceOutput, IPostLedgerTransactionOutput, IGetLedgerAccountBalanceUsecase, IPostLedgerTransactionUsecase, IRecordWalletTopUpUsecase (+6 more)

### Community 49 - "ILiveRepo"
Cohesion: 0.14
Nodes (6): IGetScheduledLivesInput, IGetScheduledLivesOutput, IGetScheduledLivesUsecase, ILiveRepo, GetScheduledLivesUsecase, LiveQueueWorker

### Community 50 - "payment-test-helpers.ts"
Cohesion: 0.30
Nodes (11): Gateway, makePayment(), mockComplete(), mockGateway(), mockLedger(), mockQueue(), mockRepo(), mockWallet() (+3 more)

### Community 51 - "compilerOptions"
Cohesion: 0.08
Nodes (24): compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, forceConsistentCasingInFileNames, incremental (+16 more)

### Community 52 - "OtpPurpose"
Cohesion: 0.06
Nodes (24): GenerateOtpInput, VerifyOtpUseCaseOutput, IVerifyOtpUseCase, IVerifyResetPasswordOtpUseCase, OtpPurpose, CHANGE_EMAIL, EMAIL_VERIFICATION, REGISTRATION (+16 more)

### Community 53 - "ChannelLiveController"
Cohesion: 0.18
Nodes (3): ChannelLiveController, DayLivesQueryDto, MonthlyLivesQueryDto

### Community 54 - "get-all-categories.impl.ts"
Cohesion: 0.19
Nodes (8): GetCategoriesInput, CategoriesOuput, CategoriesType, GetCategoriesOuput, Pagination, IGetCategoriesUsecase, ICategoriesQuery, GetCategoriesUsecase

### Community 55 - "IPaymentGateway"
Cohesion: 0.10
Nodes (12): `payments`, 30-minute expiry, Code map, Environment, Payment status, Payments module, POST /api/payments/webhooks/razorpay, POST /api/payments/webhooks/stripe (+4 more)

### Community 56 - "ledger-account.entity.ts"
Cohesion: 0.13
Nodes (12): LEDGER_CURRENCY, SystemLedgerAccountDefinition, LedgerAccountType, PLATFORM_GATEWAY, PLATFORM_REVENUE, USER_WALLET, LedgerOwnerType, PLATFORM (+4 more)

### Community 57 - "live.repository.ts"
Cohesion: 0.06
Nodes (4): GetAllChannelsRepositoryImpl, LiveRepositoryMongooseImpl, GetAllUsersRepository, escapeRegex()

### Community 59 - "main.ts"
Cohesion: 0.12
Nodes (8): Application startup and global behavior, Known repository caveats, AppModule, bootstrap(), AppError, AppExceptionFilter, GlobalExceptionFilter, TransformResponseInterceptor

### Community 60 - "User module"
Cohesion: 0.09
Nodes (19): Code map, GET /api/admin/users, GET /api/user/base, GET /api/user/profile/:id, PATCH /api/admin/users/:id/status, POST /api/user/profile/avatar, POST /api/user/profile/verify-otp, PUT /api/user/profile/social-links (+11 more)

### Community 63 - "inputs/update-user/index.ts"
Cohesion: 0.14
Nodes (7): UpdateUserBasicInput, IUpdateUserBasicRepo, IUpdateUserBasicUseCase, UpdateUserBasicUseCase, UpdateUserBasicMapper, UpdateUserBasicImplMonogoRepository, UserDocument

### Community 64 - "Auth module"
Cohesion: 0.11
Nodes (18): Auth module, Code map, Flows, GET /api/auth/google, GET /api/auth/google/callback, OTP rules, POST /api/auth/admin/signin, POST /api/auth/logout (+10 more)

### Community 65 - "Streamco Backend"
Cohesion: 0.11
Nodes (17): Admin, Advertisement Auction System, Advertiser, API Documentation, Architecture, Author, Content Creator, Environment Variables (+9 more)

### Community 67 - "AGENTS.md — Streamco Server"
Cohesion: 0.11
Nodes (17): AGENTS.md — Streamco Server, API and authorization map, `auth`, `auth-security`, `category`, Change workflow for coding agents, `channels`, Data and infrastructure notes (+9 more)

### Community 68 - "@nestjs/mongoose"
Cohesion: 0.09
Nodes (13): mongoose, @nestjs/mongoose, RefreshTokenDocument, RefreshTokenSchema, ICreateIfMissingResult, LedgerMapper, LedgerEntryRepositoryMongooseImpl, LedgerTransactionRepositoryMongooseImpl (+5 more)

### Community 69 - "live-analytics.entity.ts"
Cohesion: 0.27
Nodes (3): AgeGroupMap, GenderMap, Sponsor

### Community 72 - "api/README.md"
Cohesion: 0.14
Nodes (11): Analytics module, Code map, Category module, Code map, GET /api/admin/categories, POST /api/admin/categories/create, POST /api/admin/categories/:id/status, @nestjs/core@^11.0.1 (+3 more)

### Community 73 - "update-user-email.impl.ts"
Cohesion: 0.19
Nodes (4): UpdateUserEmailInput, IUpdateUserEmailRepo, UpdateUserEmailMapper, UpdateUserEmailImplMonogoRepository

### Community 74 - "LedgerRuleError"
Cohesion: 0.13
Nodes (10): Code map, Errors, Example: a ₹500 top-up through Razorpay, Ledger module, Personal accounts, Shared accounts, The three parts, LedgerRuleError (+2 more)

### Community 75 - "SCOPE"
Cohesion: 0.13
Nodes (12): SCOPE, ADMIN_DELETE, ADMIN_READ, ADMIN_WRITE, ADVERTISER_DELETE, ADVERTISER_READ, ADVERTISER_WRITE, USER_DELETE (+4 more)

### Community 76 - "redis"
Cohesion: 0.15
Nodes (12): command, container_name, env_file, image, ports, restart, volumes, services (+4 more)

### Community 77 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, format, lint, start, start:debug, start:dev, start:prod (+5 more)

### Community 78 - "google-oauth.spec.ts"
Cohesion: 0.06
Nodes (9): GoogleAuthGuard, GoogleCallbackGuard, OtpGenerator, AUTH_REDIRECT_MAP, DEFAULT_REDIRECT, GOOGLE_LOGIN_FAILED_PATH, GoogleAuthExceptionFilter, SETTINGS (+1 more)

### Community 80 - "channel-analytics.schema.ts"
Cohesion: 0.10
Nodes (11): ChannelAnalytics, ChannelAnalyticsDocument, ChannelAnalyticsSchema, LiveAnalytics, LiveAnalyticsDocument, LiveAnalyticsSchema, UserGender, FEMALE (+3 more)

### Community 82 - "Streamco API documentation"
Cohesion: 0.17
Nodes (12): All endpoints, Authentication, Basics, Calling from the browser, Error responses, For backend developers, Images, Pagination (+4 more)

### Community 85 - "live/application/inputs/index.ts"
Cohesion: 0.14
Nodes (9): IAdvertiserScheduledLivesInput, IMonthlyLivesInput, IAdvertiserScheduledLiveOutput, IScheduledLives, IMonthlyLivesOutput, IAdvertiserScheduledLivesUsecase, IMonthlyLivesUsecase, AdvertiserScheduledLivesUsecase (+1 more)

### Community 86 - "shared/application/tokens.ts"
Cohesion: 0.32
Nodes (9): CACHE_BASE_REPO_PORT, GENERATE_OTP_INTERFACE, MAIL_SERVICE_PORT_TOKEN, PASSWORD_HASHER_PORT, RESEND_OTP_USE_CASE, SEND_OTP_USE_CASE, VERIFY_OTP_USE_CASE, sharedProvider (+1 more)

### Community 88 - "Layer conventions"
Cohesion: 0.15
Nodes (4): Layer conventions, GetCategoriesDto, IUserQuery, GetAllUsersDto

### Community 89 - "live.repo.port.ts"
Cohesion: 0.17
Nodes (5): ScheduleLiveInput, IScheduleLiveUseCase, ICategoryChecker, ILiveQueue, ScheduleLiveUseCase

### Community 91 - "jest"
Cohesion: 0.20
Nodes (10): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment, testRegex (+2 more)

### Community 92 - "update-user-social-links.usecase.spec.ts"
Cohesion: 0.19
Nodes (3): UpdateUserSocialLinksUseCase, BLANK, setup()

### Community 93 - "payment.worker.queue.ts"
Cohesion: 0.33
Nodes (8): bullmq, ioredis, IExpirePaymentJobData, EXPIRE_PAYMENT_JOB, PAYMENT_QUEUE, PAYMENT_QUEUE_NAME, paymentQueueProvider, LOG_CONTEXT

### Community 94 - "Live module"
Cohesion: 0.22
Nodes (8): Code map, GET /api/live/:id/day, GET /api/live/:id/month, GET /api/live/scheduled/:id, Live module, PATCH /api/live/scheduled/:id/:id2, POST /api/live/:id/schedule, Rules after scheduling

### Community 96 - "class-validator"
Cohesion: 0.08
Nodes (12): class-transformer, class-validator, ResetPasswordDto, VerifyResetPasswordOtpDto, UpdateCategoryStatusDto, ALLOWED_STATUS, AllowedStatus, Order (+4 more)

### Community 98 - "IWalletRepo"
Cohesion: 0.17
Nodes (4): `wallet`, IWalletCreditInput, IWalletRepo, WalletCreditAdapter

### Community 103 - "auth.md"
Cohesion: 0.20
Nodes (5): @nestjs/passport@^11.0.5, passport-google-oauth20@^2.0.0, @nestjs/passport, passport-google-oauth20, GoogleStrategy

### Community 104 - "Channels module"
Cohesion: 0.25
Nodes (8): Channel object, Channels module, Code map, GET /api/admin/channels, GET /api/admin/channels/:id, GET /api/channels, PATCH /api/admin/channels/:id/status, POST /api/channels/create

### Community 105 - "cancel-scheduled-live.usecase.ts"
Cohesion: 0.21
Nodes (3): ICancelScheduledLiveInput, ICancelScheduledLiveUsecase, CancelScheduledLiveUsecase

### Community 107 - "get-all-categories.impl.ts"
Cohesion: 0.11
Nodes (3): GetAllCategoriesRepository, CategoryDocument, CategorySchema

### Community 109 - "get-schedule-lives.ts"
Cohesion: 0.50
Nodes (4): SortBy, CREATED_AT, TIME, TITLE

### Community 111 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 113 - "bullmq-live.queue.ts"
Cohesion: 0.20
Nodes (4): BullMQLiveQueue, LIVE_QUEUE_SERVICE, LIVE_QUEUE_TOKEN, queueProvider

### Community 117 - "SortBy"
Cohesion: 0.40
Nodes (5): SortBy, CATEGORY, CREATED_AT, TIME, TITLE

### Community 119 - "CLAUDE.md"
Cohesion: 0.50
Nodes (3): API documentation, graphify, Streamco server guidance

### Community 120 - "tsconfig.build.json"
Cohesion: 0.50
Nodes (3): ./tsconfig.json, exclude, extends

### Community 121 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^16.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 129 - "validate-env.ts"
Cohesion: 0.38
Nodes (4): DEVELOPMENT_DEFAULTS, readSetting(), RequiredSetting, validateEnv()

### Community 130 - "ErrorCode"
Cohesion: 0.29
Nodes (5): ErrorCode, ACCESS_DENIED, CHANNEL_BLOCKED, USER_NOT_EXISTS, USER_SUSPENDED

### Community 132 - "create-category.port.ts"
Cohesion: 0.40
Nodes (3): CreateCategoryInput, ICreateCategoryUasecase, CreateCategoryUasecase

### Community 133 - "Health"
Cohesion: 0.67
Nodes (3): Code map, GET /api/health/redis, Health

## Knowledge Gaps
- **79 isolated node(s):** `CATEGORY`, `CREATED_AT`, `TIME`, `TITLE`, `CREATED_AT` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 966 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `BadRequestError`, `app.module.ts`, `package.json`, `wallet.repository.ts`, `PaymentGateway`, `dependencies`, `payment.providers.ts`, `channels/application/ports/index.ts`, `IStorageService`, `auth-security.module.ts`, `Email`, `signup.controller.ts`, `category.controller.ts`, `channel.repository.ts`, `razorpay.gateway.ts`, `wallet.providers.ts`, `Payment`, `auth.module.ts`, `@nestjs/mongoose`, `AccessTokenPayload`, `RedisService`, `signup.controller.ts`, `user.providers.ts`, `Category`, `live.repository.ts`, `main.ts`, `User module`, `@nestjs/mongoose`, `api/README.md`, `SCOPE`, `google-oauth.spec.ts`, `shared/application/tokens.ts`, `payment.worker.queue.ts`, `class-validator`, `auth.md`, `bullmq-live.queue.ts`, `LOGGER_TOKEN`?**
  _High betweenness centrality (0.202) - this node is a cross-community bridge._
- **What connects `CATEGORY`, `CREATED_AT`, `TIME` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `BadRequestError` be split into smaller, more focused modules?**
  _Cohesion score 0.05510388437217705 - nodes in this community are weakly interconnected._
- **Why does `BadRequestError` connect `BadRequestError` to `Channel`, `PaymentGateway`, `.log`, `logger/index.ts`, `ILogger`, `channels/application/ports/index.ts`, `@nestjs/common`, `IStorageService`, `Email`, `channel.repository.ts`, `create-payment.usecase.ts`, `Password`, `day-lives.usecase.ts`, `Category`, `BaseUser`, `SucceessResType`, `update-category-status.port.ts`, `payment-test-helpers.ts`, `OtpPurpose`, `IPaymentGateway`, `main.ts`, `.razorpayWebhook`, `live/application/inputs/index.ts`, `Layer conventions`, `live.repo.port.ts`, `cancel-scheduled-live.usecase.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `Channel` be split into smaller, more focused modules?**
  _Cohesion score 0.041773231031543054 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `app.module.ts`, `package.json`, `wallet.repository.ts`, `dependencies`, `Email`, `category.controller.ts`, `channel.repository.ts`, `Payment`, `auth.module.ts`, `@nestjs/mongoose`, `LIVESTATUS`, `user.providers.ts`, `Category`, `live.repository.ts`, `inputs/update-user/index.ts`, `update-user-email.impl.ts`, `channel-analytics.schema.ts`, `get-all-categories.impl.ts`, `advertiser.schema.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `app.module.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.061952861952861954 - nodes in this community are weakly interconnected._