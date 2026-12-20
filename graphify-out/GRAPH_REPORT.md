# Graph Report - server  (2026-12-20)

## Corpus Check
- 780 files · ~69,361 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .tsbuildinfo 1)

## Summary
- 3171 nodes · 8956 edges · 127 communities (89 shown, 38 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 398 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5cb0e720`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- BadRequestError
- Channel
- channel-live.providers.ts
- package.json
- LedgerAccount
- wallet.providers.ts
- PaymentGateway
- .log
- signup.provider.ts
- confirm-signup-user.usecase.ts
- ledger/domain/enums/index.ts
- dependencies
- payment.providers.ts
- channel.module.ts
- @nestjs/common
- IStorageService
- UserController
- Live
- auth-security.module.ts
- channels/application/ports/index.ts
- User
- ledger-entry.repository.ts
- CloudinaryService
- UserStatus
- Email
- CHANNEL_STATUS
- razorpay.gateway.ts
- wallet-top-up.ledger.spec.ts
- create-payment.usecase.ts
- UserGender
- Payment
- ILogger
- auth.module.ts
- @nestjs/mongoose
- LIVESTATUS
- get-wallet-transactions.usecase.ts
- AccessTokenPayload
- otp.controller.ts
- RedisService
- user-repository.impl.ts
- signup.controller.ts
- live/application/inputs/index.ts
- user.providers.ts
- RefreshToken
- Category
- BaseUser
- SucceessResType
- ICategoryRepo
- ledger/application/outputs/index.ts
- ILiveRepo
- payments.md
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
- UserRole
- AGENTS.md — Streamco Server
- LedgerEntry
- live-analytics.entity.ts
- IAdvertiserScheduledLivesInput
- .razorpayWebhook
- transform-response.intercepotors.ts
- update-user-email.impl.ts
- Ledger module
- user.mappers.ts
- redis
- scripts
- auth/infrastructure/index.ts
- ChannelAnalytics
- channel-analytics.schema.ts
- .refreshToken
- Streamco API documentation
- .resetPassword
- create-category.usecase.ts
- IGetScheduledLivesInput
- shared/application/tokens.ts
- .googleCallBack
- CATEGORY_STATUS
- live.repo.port.ts
- AdvertiserScheduledLivesDto
- jest
- update-user-social-links.usecase.ts
- logger/index.ts
- Live module
- UpdateBasicDto
- class-validator
- GetScheduledLivesDto
- .getWalletTransactions
- GetWalletTransactionsDto
- IBaseRepositoryPort
- ScheduleLiveDto
- FileLogger
- auth.md
- Channels module
- cancel-scheduled-live.usecase.ts
- SignupNormalUserDto
- CategoryDocument
- LiveResponseMappers
- get-schedule-lives.ts
- BullMQPaymentQueue
- nest-cli.json
- SignupAdvertiserUserDto
- AppForbiddenException
- CreateChannelDto
- GetChannelsQueryDto
- Time
- SortBy
- advertiser.schema.ts
- CLAUDE.md
- tsconfig.build.json
- ResetPasswordDto
- VerifyResetPasswordOtpDto
- tokens.usecase.ts
- id.dto.ts
- create-id.ts

## God Nodes (most connected - your core abstractions)
1. `BadRequestError` - 109 edges
2. `@nestjs/common` - 87 edges
3. `ILogger` - 83 edges
4. `Live` - 78 edges
5. `BaseUser` - 70 edges
6. `Channel` - 66 edges
7. `Email` - 56 edges
8. `ERROR_MESSAGES` - 54 edges
9. `UserRole` - 48 edges
10. `PaymentGateway` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Errors` --references--> `LedgerRuleError`  [INFERRED]
  docs/api/ledger.md → src/modules/ledger/domain/errors/ledger-rule.error.ts
- `Using the ledger from another module` --references--> `LedgerModule`  [INFERRED]
  docs/api/ledger.md → src/modules/ledger/ledger.module.ts
- `The flow` --references--> `CompletePaymentUsecase`  [INFERRED]
  docs/api/payments.md → src/modules/payments/application/usecase/complete-payment.usecase.ts
- `Existing problems: do not copy, do not silently fix` --references--> `GetAuctionAnalyticsUsecase`  [INFERRED]
  CLAUDE.md → src/modules/analytics/application/usecases/get-auction-analytics.usecase.ts
- `Reusing what exists` --references--> `SCOPE`  [INFERRED]
  CLAUDE.md → src/modules/auth-security/domain/enums/scope.enum.ts

## Import Cycles
- 3-file cycle: `src/modules/ledger/domain/entity/ledger-entry.entity.ts -> src/modules/ledger/domain/interfaces/index.ts -> src/modules/ledger/domain/interfaces/ledger-transaction.props.ts -> src/modules/ledger/domain/entity/ledger-entry.entity.ts`
- 4-file cycle: `src/modules/user/application/index.ts -> src/modules/user/application/use-cases/index.ts -> src/modules/user/application/use-cases/update-user/index.ts -> src/modules/user/application/use-cases/update-user/update-user-status.usecase.ts -> src/modules/user/application/index.ts`

## Communities (127 total, 38 thin omitted)

### Community 0 - "BadRequestError"
Cohesion: 0.07
Nodes (21): ResetPasswordUseCaseOutPut, AgeRules, VerifyPassword, CreateAdvertiserUserInput, CreateNormalUserInput, IGoogleAuthInput, CreateUserOutPut, ICreateAdvertiserUserUseCase (+13 more)

### Community 1 - "Channel"
Cohesion: 0.05
Nodes (16): GetAllChannelsUseCaseInPut, GetChannelInput, GetAllChannelsUseCaseOutPut, IGetAllChannelsRepository, IGetAllChannelsUseCase, ChannelFilterParams, PaginatedChannelsResult, IGetBaseChannelUseCase (+8 more)

### Community 2 - "channel-live.providers.ts"
Cohesion: 0.06
Nodes (33): Reusing what exists, AnalyticsModule, GET_AUCTION_ANALYTICS_USECASE_TOKEN, advertiserAnalyticsProvider, AuthSecurityModule, CATEGORY_REPO_TOKEN, CREATE_CATEGORY_USE_CASE_TOKEN, GET_CATEGORIES_QUERY_TOKEN (+25 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (63): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2 (+55 more)

### Community 4 - "LedgerAccount"
Cohesion: 0.06
Nodes (11): ICreateIfMissingResult, ILedgerTransactionRepo, LedgerAccount, LedgerTransaction, LedgerMapper, LedgerAccountRepositoryMongooseImpl, LedgerTransactionRepositoryMongooseImpl, isDuplicateKeyError() (+3 more)

### Community 5 - "wallet.providers.ts"
Cohesion: 0.05
Nodes (21): `wallet`, Code map, How the balance is kept safe, Wallet module, IWalletCreditInput, IWalletRepo, GET_WALLET_TRANSACTIONS_USE_CASE_TOKEN, GET_WALLET_USE_CASE_TOKEN (+13 more)

### Community 6 - "PaymentGateway"
Cohesion: 0.10
Nodes (25): GATEWAY_ACCOUNT, IRecordTopUpInLedgerInput, PaymentGateway, RAZORPAY, STRIPE, PaymentStatus, CANCELLED, PENDING (+17 more)

### Community 7 - ".log"
Cohesion: 0.07
Nodes (13): Layer conventions, ResetPasswordInput, SigninInput, GoogleAuthInPut, GoogleAuthUseCaseOutPut, IGoogleAuthUseCase, IResetPasswordUseCase, ResetPasswordUseCase (+5 more)

### Community 8 - "signup.provider.ts"
Cohesion: 0.07
Nodes (21): VerifyResetPasswordOtpInput, IRefreshTokenUseCase, ITokenBlackListUseCase, IVerifyResetPasswordOtpUseCase, PASSWORD_HASHER_PORT_TOKEN, TOKEN_BLACK_LIST_USE_CASE_TOKEN, VERIFY_OTP_USE_CASE_TOKEN, VerifyResetPasswordOtpUseCase (+13 more)

### Community 9 - "confirm-signup-user.usecase.ts"
Cohesion: 0.08
Nodes (18): GenerateOtpInput, ConfirmRegistrationInput, SignupAdvertiserInput, SignupNormalUserInput, SigninUseCaseOutPut, GenerateOtpUsecaseOutPut, IAdminSigninUseCase, IConfirmSignupUserUseCase (+10 more)

### Community 10 - "ledger/domain/enums/index.ts"
Cohesion: 0.10
Nodes (21): IPostLedgerEntryInput, IPostLedgerTransactionInput, ILedgerStatementLineOutput, TransactionIdentity, LedgerEntryDirection, CREDIT, DEBIT, LedgerTransactionStatus (+13 more)

### Community 11 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, bullmq@^5.74.1, class-transformer@^0.5.1, class-validator@^0.14.3, cookie-parser@^1.4.7, ioredis@^5.9.2, mongoose@^9.3.3, multer@^2.1.1 (+20 more)

### Community 12 - "payment.providers.ts"
Cohesion: 0.08
Nodes (26): `payments`, ICompletePaymentUsecase, IExpirePaymentUsecase, IHandlePaymentWebhookUsecase, IPaymentExpiryQueue, IPaymentGatewayResolver, IPaymentRepo, IWalletCreditPort (+18 more)

### Community 13 - "channel.module.ts"
Cohesion: 0.07
Nodes (23): IGetChannelUseCase, IUpdateChannelStatusUseCase, IChannelRepo, CHANNEL_REPO_TOKEN, CREATE_CHANNEL_USE_CASE_TOKEN, GET_ALL_CHANNELS_REPO_TOKEN, GET_ALL_CHANNELS_USE_CASE_TOKEN, GET_BASE_CHANNEL_USE_CASE_TOKEN (+15 more)

### Community 14 - "@nestjs/common"
Cohesion: 0.08
Nodes (34): Auth facts, GET /api/advertiser/scheduled-live/:id/auction-analytics, GET /api/channel/:id, Access for `/api/live` endpoints, GET /api/advertiser/scheduled-live, POST /api/payments/top-up, POST /api/payments/verify, Authorization (+26 more)

### Community 15 - "IStorageService"
Cohesion: 0.06
Nodes (18): `analytics`, Analytics module, Code map, Category module, Code map, GET /api/admin/categories, POST /api/admin/categories/create, POST /api/admin/categories/:id/status (+10 more)

### Community 16 - "UserController"
Cohesion: 0.14
Nodes (3): UserController, UpdateEmailDto, SocialLinksDto

### Community 18 - "auth-security.module.ts"
Cohesion: 0.16
Nodes (6): BlacklistTokenPort, BLACKLIST_TOKEN_CACKE, TOKEN_SERVICE, RefreshTokenGuard, ResetPasswordTokenGuard, tokenProviders

### Community 19 - "channels/application/ports/index.ts"
Cohesion: 0.08
Nodes (12): CreateChannelInput, GetChannelsInput, UpdateChannelImagesInput, GetChannelsOutput, UpdateChannelImagesOutput, ICreateChannelUseCase, IUpdateChannelImageUsecase, IGetChannelsUseCase (+4 more)

### Community 20 - "User"
Cohesion: 0.06
Nodes (10): IGetBaseUserUseCase, GetBaseUserUseCase, Advertiser, User, UserContentType, SAFE_MODE, UNRESTRICTED, UserCheckAdapter (+2 more)

### Community 21 - "ledger-entry.repository.ts"
Cohesion: 0.10
Nodes (15): IGetLedgerAccountBalanceInput, IGetLedgerAccountStatementInput, LedgerResponseMapper, ILedgerAccountBalanceOutput, ILedgerAccountStatementOutput, IGetLedgerAccountBalanceUsecase, IGetLedgerAccountStatementUsecase, ILedgerAccountRepo (+7 more)

### Community 22 - "CloudinaryService"
Cohesion: 0.13
Nodes (9): cloudinary@^1.41.3, cloudinary, CLOUDINARY_CLIENT, CloudinaryService, configureCloudinary(), getRequiredEnv(), IMAGE_FORMATS, ImageFormat (+1 more)

### Community 23 - "UserStatus"
Cohesion: 0.07
Nodes (13): GetAllUsersInput, IGetAllUsersUseCase, IUserQuery, GetAllUsersUseCase, normalizeGetUsersQuery(), UserStatus, ACTIVE, DELETED (+5 more)

### Community 24 - "Email"
Cohesion: 0.12
Nodes (7): nodemailer, NodemailerService, ICheckUserExists, UpdateUserEmailUseCase, CreateAdvertiserWithGoogleAuthProps, Email, CheckUserExistsImplMongoRepository

### Community 25 - "CHANNEL_STATUS"
Cohesion: 0.06
Nodes (11): GetChannelOutPut, GetBaseChannelOutPut, ChannelProps, CHANNEL_STATUS, ACTIVE, BLOCKED, PENDING, ChannelModel (+3 more)

### Community 26 - "razorpay.gateway.ts"
Cohesion: 0.10
Nodes (19): @nestjs/config, GatewayPaymentState, INVALID, NOT_PAID, PAID, ICreateGatewayOrderInput, IGatewayPaymentResult, IGatewayWebhookEvent (+11 more)

### Community 27 - "wallet-top-up.ledger.spec.ts"
Cohesion: 0.13
Nodes (26): `ledger`, Top-ups, IEnsureSystemLedgerAccountsUsecase, EnsureSystemLedgerAccountsUsecase, GetLedgerAccountBalanceUsecase, PostLedgerTransactionUsecase, RecordWalletTopUpUsecase, SYSTEM_LEDGER_ACCOUNT_CODE (+18 more)

### Community 28 - "create-payment.usecase.ts"
Cohesion: 0.10
Nodes (15): ICompletePaymentInput, ICreatePaymentInput, IExpirePaymentInput, IHandlePaymentWebhookInput, IVerifyPaymentInput, PaymentResponseMapper, ICompletePaymentOutput, ICreatePaymentOutput (+7 more)

### Community 29 - "UserGender"
Cohesion: 0.09
Nodes (14): UserGender, FEMALE, MALE, NON_BINARY, PREFER_NOT_TO_SAY, UserSocialMediaType, FACEBOOK, INSTAGRAM (+6 more)

### Community 30 - "Payment"
Cohesion: 0.08
Nodes (4): Payment, PaymentMapper, PaymentRepositoryMongooseImpl, PaymentDocument

### Community 31 - "ILogger"
Cohesion: 0.12
Nodes (12): ResendOtpUseCaseOutPut, IMailService, IOtpService, IPasswordHasher, IGenerateTokenUseCase, IResendOtpUseCase, ISigninUseCase, GenerateOtpUseCase (+4 more)

### Community 32 - "auth.module.ts"
Cohesion: 0.10
Nodes (12): @nestjs/jwt@^11.0.2, @nestjs/jwt, @nestjs/passport, AuthModule, GoogleAuthGuard, RefreshTokenSchema, otpProviders, resetPasswordProviders (+4 more)

### Community 33 - "@nestjs/mongoose"
Cohesion: 0.11
Nodes (17): mongoose, @nestjs/mongoose, ENSURE_SYSTEM_LEDGER_ACCOUNTS_USE_CASE_TOKEN, GET_LEDGER_ACCOUNT_BALANCE_USE_CASE_TOKEN, GET_LEDGER_ACCOUNT_STATEMENT_USE_CASE_TOKEN, LEDGER_ACCOUNT_REPOSITORY_TOKEN, LEDGER_ENTRY_REPOSITORY_TOKEN, LEDGER_TRANSACTION_REPOSITORY_TOKEN (+9 more)

### Community 34 - "LIVESTATUS"
Cohesion: 0.09
Nodes (14): ScheduleLiveInput, LIVESTATUS, CANCELLED, ENDED, LIVE, SCHEDULED, VISIBILITY, PRIVATE (+6 more)

### Community 35 - "get-wallet-transactions.usecase.ts"
Cohesion: 0.11
Nodes (11): PAYMENT_CURRENCY, PAYMENT_EXPIRY_MS, IGetWalletInput, IGetWalletTransactionsInput, WalletResponseMapper, IWalletOutput, IWalletTransactionsOutput, IGetWalletTransactionsUsecase (+3 more)

### Community 36 - "AccessTokenPayload"
Cohesion: 0.11
Nodes (8): JwtTokenService, AccessTokenPayload, JwtMeta, RefreshTokenPayload, ResetPasswordPayload, VerifiedAccessTokenPayload, VerifiedRefreshTokenPayload, VerifiedResetPasswordTokenPayload

### Community 37 - "otp.controller.ts"
Cohesion: 0.08
Nodes (7): GENERATE_OTP_USE_CASE_TOKEN, RESEND_OTP_USE_CASE_TOKEN, OtpController, GenerateOtpDto, ResendOtpDto, SignupAdvertiserUserDto, OtpVerificationDto

### Community 38 - "RedisService"
Cohesion: 0.08
Nodes (5): Data and infrastructure notes, BlacklistTokenService, HealthController, RedisService, RedisAuthCachedUserRepository

### Community 39 - "user-repository.impl.ts"
Cohesion: 0.13
Nodes (9): AdvertiserRestoreProps, BaseUserRestoreProps, AdvertiserMapper, BaseUserMapper, UserMappers, AdvertiserDiscriminatorUserDocument, BaseUserDocument, UserDiscriminatorUserDocument (+1 more)

### Community 40 - "signup.controller.ts"
Cohesion: 0.10
Nodes (21): ADMIN_SIGNIN_USE_CASE_TOKEN, AUTH_CACHED_USER_REPOSITORY_PORT_TOKEN, CONFIRM_SIGNUP_USE_CASE_TOKEN, GENERATE_TOKEN_USE_CASE_TOKEN, GOOGLE_AUTH_USE_CASE_TOKEN, MAIL_SERVICE_PORT_TOKEN, OTP_SERVICE_TOKEN, REFRESH_ACCESS_TOKEN_USE_CASE_TOKEN (+13 more)

### Community 41 - "live/application/inputs/index.ts"
Cohesion: 0.13
Nodes (9): IDayLivesInput, IDayLiveOutput, IAdvertiserScheduledLivesUsecase, IDayLivesUsecase, IGetScheduledLivesUsecase, IScheduleLiveUseCase, AdvertiserScheduledLivesUsecase, DayLivesUsecase (+1 more)

### Community 42 - "user.providers.ts"
Cohesion: 0.12
Nodes (24): CREATE_NORMAL_USER_PORT, PASSWORD_HASHER_PORT, UPDATE_USER_EMAIL_PORT, USER_REPOSITORY_PORT, CHECK_USER_EXISTS_REPO_TOKEN, CREATE_ADVERTISER_USE_CASE_TOKEN, CREATE_USER_USE_CASE_TOKEN, CREATE_USER_WITH_GOOGLE_AUTH_USE_CASE_TOKEN (+16 more)

### Community 43 - "RefreshToken"
Cohesion: 0.10
Nodes (4): RefreshTokenPort, RefreshToken, MonogodbRefreshTokenRepository, RefreshTokenDocument

### Community 44 - "Category"
Cohesion: 0.11
Nodes (4): Category, Slug, CategoryMapper, CategoryRepositoryImplMonogoDB

### Community 46 - "SucceessResType"
Cohesion: 0.14
Nodes (8): UpdateAvatarUrlType, IUpdateUserAvatarUlrUsecase, IUpdateUserBasicUseCase, IVerifyOtpEmailUpdateUseCase, UpdateUserBasicUseCase, VerifyOtpEmailUpdateUseCase, VerifyOtpInterface, SucceessResType

### Community 47 - "ICategoryRepo"
Cohesion: 0.11
Nodes (8): CreateCategoryInput, UpdateCategoryStatusInput, ICategoryRepo, ICreateCategoryUasecase, IUpdateCategoryStatusUsecase, CreateCategoryUasecase, UpdateCategoryStatusUsecase, CategoryCheckerImpl

### Community 48 - "ledger/application/outputs/index.ts"
Cohesion: 0.11
Nodes (6): IRecordWalletTopUpInput, IEnsureSystemLedgerAccountsOutput, IPostLedgerTransactionOutput, IPostLedgerTransactionUsecase, IRecordWalletTopUpUsecase, systemAccounts()

### Community 49 - "ILiveRepo"
Cohesion: 0.11
Nodes (6): IMonthlyLivesInput, IMonthlyLivesOutput, IMonthlyLivesUsecase, ILiveRepo, MonthlyLivesUsecase, LiveQueueWorker

### Community 50 - "payments.md"
Cohesion: 0.11
Nodes (3): PaymentController, CreatePaymentDto, VerifyPaymentDto

### Community 51 - "compilerOptions"
Cohesion: 0.08
Nodes (24): compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, forceConsistentCasingInFileNames, incremental (+16 more)

### Community 52 - "OtpPurpose"
Cohesion: 0.05
Nodes (28): bcrypt@^6.0.0, bcrypt, VerifyOtpUseCaseOutput, IVerifyOtpUseCase, VerifyOtpUseCase, OtpPurpose, CHANGE_EMAIL, EMAIL_VERIFICATION (+20 more)

### Community 53 - "ChannelLiveController"
Cohesion: 0.13
Nodes (8): Adding an endpoint: checklist, Existing problems: do not copy, do not silently fix, How this codebase is built, Layout for a new module, Templates, ChannelLiveController, DayLivesQueryDto, MonthlyLivesQueryDto

### Community 54 - "get-all-categories.impl.ts"
Cohesion: 0.17
Nodes (9): GetCategoriesInput, CategoriesOuput, CategoriesType, GetCategoriesOuput, Pagination, IGetCategoriesUsecase, ICategoriesQuery, GetCategoriesUsecase (+1 more)

### Community 55 - "IPaymentGateway"
Cohesion: 0.11
Nodes (9): 30-minute expiry, Code map, Environment, Payment status, Payments module, POST /api/payments/webhooks/razorpay, POST /api/payments/webhooks/stripe, The flow (+1 more)

### Community 56 - "ledger-account.entity.ts"
Cohesion: 0.14
Nodes (12): LEDGER_CURRENCY, SystemLedgerAccountCode, SystemLedgerAccountDefinition, LedgerAccountType, PLATFORM_GATEWAY, PLATFORM_REVENUE, USER_WALLET, LedgerOwnerType (+4 more)

### Community 57 - "live.repository.ts"
Cohesion: 0.15
Nodes (4): LiveMappers, LiveRepositoryMongooseImpl, LiveDocument, LiveSchema

### Community 59 - "main.ts"
Cohesion: 0.14
Nodes (8): Application startup and global behavior, Known repository caveats, AppModule, bootstrap(), AppError, UnauthorizedError, AppExceptionFilter, GlobalExceptionFilter

### Community 60 - "User module"
Cohesion: 0.12
Nodes (13): Code map, GET /api/admin/users, GET /api/user/base, GET /api/user/profile/:id, PATCH /api/admin/users/:id/status, POST /api/user/profile/avatar, POST /api/user/profile/verify-otp, PUT /api/user/profile/social-links (+5 more)

### Community 63 - "inputs/update-user/index.ts"
Cohesion: 0.18
Nodes (4): UpdateUserBasicInput, IUpdateUserBasicRepo, UpdateUserBasicMapper, UpdateUserBasicImplMonogoRepository

### Community 64 - "Auth module"
Cohesion: 0.11
Nodes (18): Auth module, Code map, Flows, GET /api/auth/google, GET /api/auth/google/callback, OTP rules, POST /api/auth/admin/signin, POST /api/auth/logout (+10 more)

### Community 65 - "Streamco Backend"
Cohesion: 0.11
Nodes (17): Admin, Advertisement Auction System, Advertiser, API Documentation, Architecture, Author, Content Creator, Environment Variables (+9 more)

### Community 66 - "UserRole"
Cohesion: 0.17
Nodes (7): UserRole, ADMIN, ADVERTISER, USER, CreateAdvertiserProps, HashedPassword, UniqueIdService

### Community 67 - "AGENTS.md — Streamco Server"
Cohesion: 0.12
Nodes (16): AGENTS.md — Streamco Server, API and authorization map, `auth`, `auth-security`, `category`, Change workflow for coding agents, `channels`, Dependency injection and boundaries (+8 more)

### Community 69 - "live-analytics.entity.ts"
Cohesion: 0.29
Nodes (3): AgeGroupMap, GenderMap, Sponsor

### Community 72 - "transform-response.intercepotors.ts"
Cohesion: 0.17
Nodes (7): @nestjs/core@^11.0.1, rxjs@^7.8.1, @nestjs/core, rxjs, RESPONSE_MESSAGE, Response, TransformResponseInterceptor

### Community 73 - "update-user-email.impl.ts"
Cohesion: 0.21
Nodes (5): UpdateUserEmailInput, IUpdateUserEmailRepo, IUpdateUserEmailUseCase, UpdateUserEmailMapper, UpdateUserEmailImplMonogoRepository

### Community 74 - "Ledger module"
Cohesion: 0.14
Nodes (9): Code map, Errors, Example: a ₹500 top-up through Razorpay, Ledger module, Personal accounts, Shared accounts, The three parts, Using the ledger from another module (+1 more)

### Community 75 - "user.mappers.ts"
Cohesion: 0.22
Nodes (4): IGetBaseUserOutput, UserResponseMapper, GetUserProfileMapper, UserResponse

### Community 76 - "redis"
Cohesion: 0.15
Nodes (12): command, container_name, env_file, image, ports, restart, volumes, services (+4 more)

### Community 77 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, format, lint, start, start:debug, start:dev, start:prod (+5 more)

### Community 80 - "channel-analytics.schema.ts"
Cohesion: 0.15
Nodes (6): ChannelAnalytics, ChannelAnalyticsDocument, ChannelAnalyticsSchema, LiveAnalytics, LiveAnalyticsDocument, LiveAnalyticsSchema

### Community 82 - "Streamco API documentation"
Cohesion: 0.17
Nodes (12): All endpoints, Authentication, Basics, Calling from the browser, Error responses, For backend developers, Images, Pagination (+4 more)

### Community 85 - "IGetScheduledLivesInput"
Cohesion: 0.26
Nodes (5): IGetScheduledLivesInput, IAdvertiserScheduledLiveOutput, IScheduledLives, IGetScheduledLivesOutput, IPagination

### Community 86 - "shared/application/tokens.ts"
Cohesion: 0.23
Nodes (9): CACHE_BASE_REPO_PORT, GENERATE_OTP_INTERFACE, MAIL_SERVICE_PORT_TOKEN, PASSWORD_HASHER_PORT, RESEND_OTP_USE_CASE, SEND_OTP_USE_CASE, VERIFY_OTP_USE_CASE, sharedProvider (+1 more)

### Community 88 - "CATEGORY_STATUS"
Cohesion: 0.24
Nodes (5): CATEGORY_STATUS, ACTIVE, BLOCKED, GetCategoriesDto, UpdateCategoryStatusDto

### Community 89 - "live.repo.port.ts"
Cohesion: 0.20
Nodes (3): ICategoryChecker, ILiveQueue, ScheduleLiveUseCase

### Community 90 - "AdvertiserScheduledLivesDto"
Cohesion: 0.18
Nodes (4): AdvertiserScheduledLivesDto, Order, ASC, DESC

### Community 91 - "jest"
Cohesion: 0.20
Nodes (10): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment, testRegex (+2 more)

### Community 92 - "update-user-social-links.usecase.ts"
Cohesion: 0.31
Nodes (3): SocialLinksInput, IUpdateUserSocialLinksUseCase, UpdateUserSocialLinksUseCase

### Community 93 - "logger/index.ts"
Cohesion: 0.19
Nodes (10): bullmq, ioredis, LIVE_QUEUE_TOKEN, IExpirePaymentJobData, EXPIRE_PAYMENT_JOB, PAYMENT_QUEUE, PAYMENT_QUEUE_NAME, LOG_CONTEXT (+2 more)

### Community 94 - "Live module"
Cohesion: 0.22
Nodes (8): Code map, GET /api/live/:id/day, GET /api/live/:id/month, GET /api/live/scheduled/:id, Live module, PATCH /api/live/scheduled/:id/:id2, POST /api/live/:id/schedule, Rules after scheduling

### Community 103 - "auth.md"
Cohesion: 0.29
Nodes (3): GoogleStrategy, OAuthState, parseOAuthState()

### Community 104 - "Channels module"
Cohesion: 0.25
Nodes (8): Channel object, Channels module, Code map, GET /api/admin/channels, GET /api/admin/channels/:id, GET /api/channels, PATCH /api/admin/channels/:id/status, POST /api/channels/create

### Community 105 - "cancel-scheduled-live.usecase.ts"
Cohesion: 0.36
Nodes (3): ICancelScheduledLiveInput, ICancelScheduledLiveUsecase, CancelScheduledLiveUsecase

### Community 109 - "get-schedule-lives.ts"
Cohesion: 0.29
Nodes (6): ALLOWED_STATUS, AllowedStatus, SortBy, CREATED_AT, TIME, TITLE

### Community 111 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 117 - "SortBy"
Cohesion: 0.40
Nodes (5): SortBy, CATEGORY, CREATED_AT, TIME, TITLE

### Community 119 - "CLAUDE.md"
Cohesion: 0.50
Nodes (3): API documentation, graphify, Streamco server guidance

### Community 120 - "tsconfig.build.json"
Cohesion: 0.50
Nodes (3): ./tsconfig.json, exclude, extends

## Knowledge Gaps
- **79 isolated node(s):** `USER_READ`, `USER_WRITE`, `USER_DELETE`, `ADVERTISER_READ`, `ADVERTISER_WRITE` (+74 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 810 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `Channel`, `channel-live.providers.ts`, `package.json`, `LedgerAccount`, `wallet.providers.ts`, `PaymentGateway`, `dependencies`, `payment.providers.ts`, `channel.module.ts`, `IStorageService`, `auth-security.module.ts`, `ledger-entry.repository.ts`, `CloudinaryService`, `razorpay.gateway.ts`, `Payment`, `auth.module.ts`, `@nestjs/mongoose`, `AccessTokenPayload`, `otp.controller.ts`, `RedisService`, `user-repository.impl.ts`, `signup.controller.ts`, `user.providers.ts`, `OtpPurpose`, `live.repository.ts`, `main.ts`, `User module`, `transform-response.intercepotors.ts`, `create-category.usecase.ts`, `shared/application/tokens.ts`, `logger/index.ts`, `auth.md`, `AppForbiddenException`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **What connects `USER_READ`, `USER_WRITE`, `USER_DELETE` to the rest of the system?**
  _79 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `BadRequestError` be split into smaller, more focused modules?**
  _Cohesion score 0.06538987688098495 - nodes in this community are weakly interconnected._
- **Why does `BadRequestError` connect `BadRequestError` to `Channel`, `PaymentGateway`, `.log`, `signup.provider.ts`, `payment.providers.ts`, `channel.module.ts`, `@nestjs/common`, `IStorageService`, `channels/application/ports/index.ts`, `User`, `Email`, `create-payment.usecase.ts`, `UserGender`, `ILogger`, `user-repository.impl.ts`, `live/application/inputs/index.ts`, `BaseUser`, `ICategoryRepo`, `ILiveRepo`, `payments.md`, `OtpPurpose`, `IPaymentGateway`, `main.ts`, `UserRole`, `.razorpayWebhook`, `create-category.usecase.ts`, `update-user-social-links.usecase.ts`, `cancel-scheduled-live.usecase.ts`, `AppForbiddenException`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `Channel` be split into smaller, more focused modules?**
  _Cohesion score 0.04701733764325595 - nodes in this community are weakly interconnected._
- **Why does `ILogger` connect `ILogger` to `BadRequestError`, `channel-live.providers.ts`, `LedgerAccount`, `wallet.providers.ts`, `PaymentGateway`, `.log`, `signup.provider.ts`, `confirm-signup-user.usecase.ts`, `ledger/domain/enums/index.ts`, `payment.providers.ts`, `@nestjs/common`, `ledger-entry.repository.ts`, `Email`, `wallet-top-up.ledger.spec.ts`, `create-payment.usecase.ts`, `@nestjs/mongoose`, `user.providers.ts`, `ledger/application/outputs/index.ts`, `ILiveRepo`, `OtpPurpose`, `IPaymentGateway`, `Ledger module`, `live.repo.port.ts`, `logger/index.ts`, `FileLogger`, `BullMQPaymentQueue`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `channel-live.providers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06086956521739131 - nodes in this community are weakly interconnected._