# Graph Report - src  (2026-12-18)

## Corpus Check
- 678 files · ~43,383 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2592 nodes · 7149 edges · 120 communities (76 shown, 44 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 204 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d0794907`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ILogger
- errors/index.ts
- RedisAuthCachedUserRepository
- UserGender
- channel.module.ts
- user-repository.impl.ts
- user.providers.ts
- Live
- LIVESTATUS
- signup.provider.ts
- RefreshToken
- razorpay.gateway.ts
- UserRole
- Category
- user.controller.ts
- channel-live.providers.ts
- UserController
- AppError
- TokenServicePort
- AccessTokenPayload
- BaseUser
- User
- ref_nestjs_common
- generate-otp.usecase.ts
- Email
- channels/application/inputs/index.ts
- logger/index.ts
- payment-test-helpers.ts
- get-all-categories.impl.ts
- Channel
- get-auction-analytics.usecase.ts
- SCOPE
- auth.module.ts
- UserGender
- get-wallet.usecase.ts
- payment-gateway.port.ts
- UpdateUserEmailInput
- UpdateUserBasicInput
- LiveAnalytics
- .googleCallBack
- CATEGORY_STATUS
- payments.module.ts
- ICategoryRepo
- category.providers.ts
- payments/application/ports/in/index.ts
- wallet.providers.ts
- BadRequestError
- IStorageService
- OtpPurpose
- live.worker.queue.ts
- GetTransactionHistoryDto
- get-scheduled-lives.usecase.ts
- auth/infrastructure/security/bcrypt-password-hasher.impl.ts
- .resetPassword
- .getAllChannels
- SignupAdvertiserUserDto
- Wallet
- .refreshToken
- RegistrationController
- payment.entity.ts
- ChannelLiveController
- WalletRepositoryMongooseImpl
- cancel-scheduled-live.usecase.ts
- payment.worker.queue.ts
- BaseUserDocument
- payments/application/inputs/index.ts
- wallet.repository.ts
- CategoryController
- channels/application/inputs/index.ts
- Payment
- ILiveRepo
- PaymentWebhookController
- app.module.ts
- .getChannels
- .getScheduledLives
- ErrorCode
- ICreatePaymentOutput
- .execute
- main.ts
- .getAuctionAnalytics
- IBaseRepositoryPort
- PaymentRepositoryMongooseImpl
- shared.provoder.ts
- .getWallet
- Time
- BullMQLiveQueue
- get-user-profile.mapper.ts
- bullmq-live.queue.ts
- OtpVerificationDto
- tokens.usecase.ts
- payment.providers.ts
- create-id.ts
- FileLogger
- RedisService
- ref_class_validator
- CreateCategoryDto
- BullMQPaymentQueue
- CreateChannelDto
- AppForbiddenException
- ScheduleLiveDto
- PaymentQueueWorker
- LiveQueueWorker
- PaymentStatus
- wallet-credit.port.ts
- id.dto.ts
- USER_REPOSITORY_PORT
- PaymentModel

## God Nodes (most connected - your core abstractions)
1. `BadRequestError` - 94 edges
2. `Live` - 77 edges
3. `BaseUser` - 70 edges
4. `Channel` - 65 edges
5. `Email` - 56 edges
6. `ILogger` - 54 edges
7. `ERROR_MESSAGES` - 50 edges
8. `UserRole` - 48 edges
9. `User` - 43 edges
10. `UserRepositoryPort` - 43 edges

## Surprising Connections (you probably didn't know these)
- `bootstrap()` --calls--> `AppExceptionFilter`  [EXTRACTED]
  src/main.ts → src/shared/filters/app-exception.filter.ts
- `WalletRepositoryMongooseImpl` --implements--> `IWalletRepo`  [EXTRACTED]
  src/modules/wallet/infrastructure/repository/wallet.repository.ts → src/modules/wallet/application/ports/out/wallet.repo.port.ts
- `repoWith()` --calls--> `WalletRepositoryMongooseImpl`  [EXTRACTED]
  src/modules/wallet/test/wallet.repository.spec.ts → src/modules/wallet/infrastructure/repository/wallet.repository.ts
- `VerifyOtpUseCase` --implements--> `IVerifyOtpUseCase`  [EXTRACTED]
  src/modules/auth/application/use-cases/otp/verify-otp.usecase.ts → src/modules/auth/application/ports/usecase/verify-otp.usecase.port.ts
- `ResendOtpUseCase` --implements--> `IResendOtpUseCase`  [EXTRACTED]
  src/modules/auth/application/use-cases/otp/resend-otp.usecase.ts → src/modules/auth/application/ports/usecase/resend-otp-usecase.port.ts

## Import Cycles
- 4-file cycle: `src/modules/user/application/index.ts -> src/modules/user/application/use-cases/index.ts -> src/modules/user/application/use-cases/update-user/index.ts -> src/modules/user/application/use-cases/update-user/update-user-status.usecase.ts -> src/modules/user/application/index.ts`

## Communities (120 total, 44 thin omitted)

### Community 0 - "ILogger"
Cohesion: 0.07
Nodes (26): IOtpService, IPasswordHasher, IGenerateTokenUseCase, IRefreshTokenUseCase, ITokenBlackListUseCase, ResetPasswordUseCase, AdminSigninUseCase, SigninUseCase (+18 more)

### Community 1 - "errors/index.ts"
Cohesion: 0.06
Nodes (22): ISignoutUseCase, RefreshAccessTokenUseCase, AgeRules, CreateCategoryInput, ICreateCategoryUasecase, UpdateAvatarUrlType, SocialLinksInput, SucceessOtpSend (+14 more)

### Community 3 - "UserGender"
Cohesion: 0.13
Nodes (8): UserContentType, SAFE_MODE, UNRESTRICTED, AdvertiserRestoreProps, BaseUserRestoreProps, CreateUserProps, UserRestoreProps, UniqueIdService

### Community 4 - "channel.module.ts"
Cohesion: 0.08
Nodes (21): GET_AUCTION_ANALYTICS_USECASE_TOKEN, IGetChannelUseCase, IUpdateChannelStatusUseCase, IChannelRepo, CHANNEL_REPO_TOKEN, CREATE_CHANNEL_USE_CASE_TOKEN, GET_ALL_CHANNELS_REPO_TOKEN, GET_ALL_CHANNELS_USE_CASE_TOKEN (+13 more)

### Community 5 - "user-repository.impl.ts"
Cohesion: 0.17
Nodes (9): Advertiser, AdvertiserMapper, BaseUserMapper, UserMappers, MongoRepository, AdvertiserDiscriminatorUserDocument, UserDiscriminatorUserDocument, AdvertiserMongoDocument (+1 more)

### Community 6 - "user.providers.ts"
Cohesion: 0.14
Nodes (22): USER_REPOSITORY_PORT, CHECK_USER_EXISTS_REPO_TOKEN, CREATE_ADVERTISER_USE_CASE_TOKEN, CREATE_USER_USE_CASE_TOKEN, CREATE_USER_WITH_GOOGLE_AUTH_USE_CASE_TOKEN, GET_ALL_USERS_QUERY_IMPL_TOKEN, GET_ALL_USERS_USE_CASE_TOKEN, GET_BASE_USER_USE_CASE_TOKEN (+14 more)

### Community 7 - "Live"
Cohesion: 0.04
Nodes (3): Live, LiveMappers, LiveRepositoryMongooseImpl

### Community 8 - "LIVESTATUS"
Cohesion: 0.09
Nodes (14): LIVESTATUS, CANCELLED, ENDED, LIVE, SCHEDULED, VISIBILITY, PRIVATE, PUBLIC (+6 more)

### Community 9 - "signup.provider.ts"
Cohesion: 0.12
Nodes (23): IVerifyOtpUseCase, ADMIN_SIGNIN_USE_CASE_TOKEN, AUTH_CACHED_USER_REPOSITORY_PORT_TOKEN, CONFIRM_SIGNUP_USE_CASE_TOKEN, GENERATE_OTP_USE_CASE_TOKEN, GENERATE_TOKEN_USE_CASE_TOKEN, GOOGLE_AUTH_USE_CASE_TOKEN, MAIL_SERVICE_PORT_TOKEN (+15 more)

### Community 10 - "RefreshToken"
Cohesion: 0.11
Nodes (4): RefreshTokenPort, RefreshToken, MonogodbRefreshTokenRepository, RefreshTokenDocument

### Community 11 - "razorpay.gateway.ts"
Cohesion: 0.09
Nodes (9): requireConfig(), hmacSha256Hex(), isSameSignature(), PAID_EVENTS, RazorpayGateway, RazorpayPaymentEntity, RazorpayWebhookBody, FINAL_STATES (+1 more)

### Community 12 - "UserRole"
Cohesion: 0.07
Nodes (18): GoogleAuthUseCaseOutPut, ResetPasswordUseCaseOutPut, IGoogleAuthInput, GetAllUsersInput, ICreateUserWithGoogleAuthUseCase, CreateUserWithGoogleAuthUseCase, normalizeGetUsersQuery(), UserRole (+10 more)

### Community 13 - "Category"
Cohesion: 0.10
Nodes (4): Category, Slug, CategoryMapper, CategoryRepositoryImplMonogoDB

### Community 14 - "user.controller.ts"
Cohesion: 0.16
Nodes (7): AccessTokenGuard, ScopeGuard, ROUTES, SUCCESS_MESSAGE, ResponseMessage(), ActiveUserGuard, STORAGE_SERVICE_PORT_TOKEN

### Community 15 - "channel-live.providers.ts"
Cohesion: 0.22
Nodes (11): ADVERTISER_SCHEDULED_LIVE_USE_CASE_TOKEN, CANCEL_SCHEDULED_LIVE_USE_CASE_TOKEN, CATEGORY_CHECKER_TOKEN, DAY_LIVES_USE_CASE_TOKEN, GET_SCHEDULED_LIVE_USE_CASE_TOKEN, LIVE_REPOSITORY_TOKEN, MONTHLY_LIVES_USE_CASE_TOKEN, SCHEDULE_LIVE_USE_CASE_TOKEN (+3 more)

### Community 16 - "UserController"
Cohesion: 0.14
Nodes (5): Scopes(), UserController, UpdateEmailDto, SocialLinksDto, RequestWithUserInterface

### Community 17 - "AppError"
Cohesion: 0.24
Nodes (3): AppError, UnauthorizedError, GlobalExceptionFilter

### Community 18 - "TokenServicePort"
Cohesion: 0.09
Nodes (7): BlacklistTokenPort, TokenServicePort, BLACKLIST_TOKEN_CACKE, TOKEN_SERVICE, RefreshTokenGuard, ResetPasswordTokenGuard, tokenProviders

### Community 19 - "AccessTokenPayload"
Cohesion: 0.17
Nodes (9): ResetPasswordInput, JwtTokenService, AccessTokenPayload, JwtMeta, RefreshTokenPayload, ResetPasswordPayload, VerifiedAccessTokenPayload, VerifiedRefreshTokenPayload (+1 more)

### Community 20 - "BaseUser"
Cohesion: 0.05
Nodes (7): IGetAllUsersUseCase, IUserQuery, GetAllUsersUseCase, BaseUser, GetAllUsersRepository, AdminController, GetAllUsersDto

### Community 21 - "User"
Cohesion: 0.09
Nodes (9): IGetBaseUserUseCase, GetBaseUserUseCase, User, UserSocialMediaType, FACEBOOK, INSTAGRAM, X, YOUTUBE (+1 more)

### Community 22 - "ref_nestjs_common"
Cohesion: 0.10
Nodes (8): CLOUDINARY_CLIENT, CloudinaryService, configureCloudinary(), getRequiredEnv(), IMAGE_FORMATS, ImageFormat, StoredCloudinaryAsset, MulterConfigService

### Community 23 - "generate-otp.usecase.ts"
Cohesion: 0.06
Nodes (25): GenerateOtpInput, SigninInput, ConfirmRegistrationInput, SignupAdvertiserInput, SignupNormalUserInput, SigninUseCaseOutPut, GenerateOtpUsecaseOutPut, ResendOtpUseCaseOutPut (+17 more)

### Community 24 - "Email"
Cohesion: 0.09
Nodes (8): IMailService, NodemailerService, ICheckUserExists, CreateAdvertiserProps, CreateAdvertiserWithGoogleAuthProps, Email, IMailService, NodemailerService

### Community 25 - "channels/application/inputs/index.ts"
Cohesion: 0.16
Nodes (7): CreateChannelInput, UpdateChannelImagesInput, UpdateChannelImagesOutput, ICreateChannelUseCase, IUpdateChannelImageUsecase, CreateChannelUsecase, UpdateChannelImageUsecase

### Community 26 - "logger/index.ts"
Cohesion: 0.13
Nodes (4): ICompletePaymentInput, ICompletePaymentOutput, ICompletePaymentUsecase, CompletePaymentUsecase

### Community 27 - "payment-test-helpers.ts"
Cohesion: 0.19
Nodes (13): PaymentDocument, PaymentSchema, input, Gateway, makePayment(), mockComplete(), mockGateway(), mockQueue() (+5 more)

### Community 28 - "get-all-categories.impl.ts"
Cohesion: 0.21
Nodes (8): GetCategoriesInput, CategoriesOuput, CategoriesType, GetCategoriesOuput, Pagination, IGetCategoriesUsecase, ICategoriesQuery, GetCategoriesUsecase

### Community 29 - "Channel"
Cohesion: 0.05
Nodes (20): GetAllChannelsUseCaseInPut, GetAllChannelsUseCaseOutPut, GetBaseChannelOutPut, IGetAllChannelsRepository, IGetAllChannelsUseCase, ChannelFilterParams, PaginatedChannelsResult, GetAllChannelsUseCase (+12 more)

### Community 30 - "get-auction-analytics.usecase.ts"
Cohesion: 0.23
Nodes (4): AdvertiserReponseMappers, IGetAuctionAnalyticsOutput, IGetAuctionAnalyticsUsecase, GetAuctionAnalyticsUsecase

### Community 31 - "SCOPE"
Cohesion: 0.13
Nodes (12): SCOPE, ADMIN_DELETE, ADMIN_READ, ADMIN_WRITE, ADVERTISER_DELETE, ADVERTISER_READ, ADVERTISER_WRITE, USER_DELETE (+4 more)

### Community 32 - "auth.module.ts"
Cohesion: 0.08
Nodes (10): GoogleAuthGuard, OtpGenerator, RefreshTokenSchema, GoogleStrategy, OAuthState, parseOAuthState(), infraProviders, otpProviders (+2 more)

### Community 33 - "UserGender"
Cohesion: 0.06
Nodes (14): ChannelAnalytics, ChannelAnalyticsDocument, ChannelAnalyticsSchema, LiveAnalytics, LiveAnalyticsDocument, LiveAnalyticsSchema, SignupNormalUserDto, UserGender (+6 more)

### Community 34 - "get-wallet.usecase.ts"
Cohesion: 0.18
Nodes (5): IGetWalletInput, WalletResponseMapper, IWalletOutput, IGetWalletUsecase, GetWalletUsecase

### Community 35 - "payment-gateway.port.ts"
Cohesion: 0.12
Nodes (11): GatewayPaymentState, INVALID, NOT_PAID, PAID, ICreateGatewayOrderInput, IGatewayPaymentResult, IGatewayWebhookEvent, IGatewayWebhookResult (+3 more)

### Community 36 - "UpdateUserEmailInput"
Cohesion: 0.26
Nodes (4): UpdateUserEmailInput, IUpdateUserEmailRepo, UpdateUserEmailMapper, UpdateUserEmailImplMonogoRepository

### Community 37 - "UpdateUserBasicInput"
Cohesion: 0.14
Nodes (7): UpdateUserBasicInput, IUpdateUserBasicRepo, IUpdateUserBasicUseCase, UpdateUserBasicUseCase, UpdateUserBasicMapper, UpdateUserBasicImplMonogoRepository, UserDocument

### Community 38 - "LiveAnalytics"
Cohesion: 0.06
Nodes (5): ChannelAnalytics, LiveAnalytics, AgeGroupMap, GenderMap, Sponsor

### Community 39 - ".googleCallBack"
Cohesion: 0.14
Nodes (6): GoogleAuthInPut, IGoogleAuthUseCase, AUTH_REDIRECT_MAP, DEFAULT_REDIRECT, GoogleAuthController, RequestWithGoogle

### Community 40 - "CATEGORY_STATUS"
Cohesion: 0.12
Nodes (8): CATEGORY_STATUS, ACTIVE, BLOCKED, GetAllCategoriesRepository, CategoryDocument, CategorySchema, GetCategoriesDto, UpdateCategoryStatusDto

### Community 41 - "payments.module.ts"
Cohesion: 0.14
Nodes (6): AuthSecurityModule, PaymentsModule, UserModule, WalletSchema, walletProviders, WalletModule

### Community 42 - "ICategoryRepo"
Cohesion: 0.15
Nodes (3): ICategoryRepo, CreateCategoryUasecase, UpdateCategoryStatusUsecase

### Community 43 - "category.providers.ts"
Cohesion: 0.28
Nodes (8): CATEGORY_REPO_TOKEN, CREATE_CATEGORY_USE_CASE_TOKEN, GET_CATEGORIES_QUERY_TOKEN, GET_CATEGORIES_USE_CASE_TOKEN, UPDATE_CATEGORY_STATUS_USE_CASE_TOKEN, CategoryCheckerImpl, categoryProviders, ICategoryChecker

### Community 44 - "payments/application/ports/in/index.ts"
Cohesion: 0.14
Nodes (6): IExpirePaymentInput, IHandlePaymentWebhookInput, IExpirePaymentUsecase, IHandlePaymentWebhookUsecase, ExpirePaymentUsecase, HandlePaymentWebhookUsecase

### Community 45 - "wallet.providers.ts"
Cohesion: 0.19
Nodes (4): IWalletRepo, GET_WALLET_USE_CASE_TOKEN, WALLET_REPOSITORY_TOKEN, WalletCreditAdapter

### Community 46 - "BadRequestError"
Cohesion: 0.10
Nodes (3): VerifyPassword, UserVerificationRule, BadRequestError

### Community 47 - "IStorageService"
Cohesion: 0.25
Nodes (5): GetChannelOutPut, ChannelResponseMappers, IGetBaseUserOutput, UserResponseMapper, IStorageService

### Community 48 - "OtpPurpose"
Cohesion: 0.06
Nodes (24): VerifyOtpUseCaseOutput, VerifyOtpUseCase, OtpPurpose, CHANGE_EMAIL, EMAIL_VERIFICATION, REGISTRATION, RESET_PASSWORD, SIGNIN (+16 more)

### Community 49 - "live.worker.queue.ts"
Cohesion: 0.27
Nodes (4): RedisModule, REDIS_CLIENT, redisProvider, CHACHE_REPO_TOKEN

### Community 50 - "GetTransactionHistoryDto"
Cohesion: 0.07
Nodes (5): GetScheduledLivesDto, PaymentController, CreatePaymentDto, GetTransactionHistoryDto, VerifyPaymentDto

### Community 51 - "get-scheduled-lives.usecase.ts"
Cohesion: 0.23
Nodes (6): IGetScheduledLivesInput, LiveResponseMappers, IGetScheduledLives, IGetScheduledLivesOutput, IGetScheduledLivesUsecase, GetScheduledLivesUsecase

### Community 53 - ".resetPassword"
Cohesion: 0.08
Nodes (7): VerifyResetPasswordOtpInput, IResetPasswordUseCase, IVerifyResetPasswordOtpUseCase, VerifyResetPasswordOtpUseCase, ResetPasswordController, ResetPasswordDto, VerifyResetPasswordOtpDto

### Community 59 - "payment.entity.ts"
Cohesion: 0.11
Nodes (8): PAYMENT_CURRENCY, PAYMENT_EXPIRY_MS, PaymentGateway, RAZORPAY, STRIPE, CreatePaymentProps, RestorePaymentProps, Amount

### Community 60 - "ChannelLiveController"
Cohesion: 0.18
Nodes (3): ChannelLiveController, DayLivesQueryDto, MonthlyLivesQueryDto

### Community 61 - "WalletRepositoryMongooseImpl"
Cohesion: 0.19
Nodes (4): WalletRepositoryMongooseImpl, duplicateKey, repoWith(), UpdateResult

### Community 62 - "cancel-scheduled-live.usecase.ts"
Cohesion: 0.23
Nodes (3): ICancelScheduledLiveInput, ICancelScheduledLiveUsecase, CancelScheduledLiveUsecase

### Community 63 - "payment.worker.queue.ts"
Cohesion: 0.35
Nodes (5): IExpirePaymentJobData, EXPIRE_PAYMENT_JOB, PAYMENT_QUEUE, PAYMENT_QUEUE_NAME, LOG_CONTEXT

### Community 65 - "payments/application/inputs/index.ts"
Cohesion: 0.06
Nodes (13): IGetTransactionHistoryInput, IVerifyPaymentInput, PaymentResponseMapper, IPaymentStatusOutput, ITransactionHistoryOutput, ITransactionOutput, IGetTransactionHistoryUsecase, IVerifyPaymentUsecase (+5 more)

### Community 66 - "wallet.repository.ts"
Cohesion: 0.26
Nodes (3): WalletMapper, WalletDocument, WalletModel

### Community 67 - "CategoryController"
Cohesion: 0.15
Nodes (3): UpdateCategoryStatusInput, IUpdateCategoryStatusUsecase, CategoryController

### Community 68 - "channels/application/inputs/index.ts"
Cohesion: 0.14
Nodes (4): GetChannelInput, IGetBaseChannelUseCase, GetBaseChannelUseCase, ChannelController

### Community 70 - "ILiveRepo"
Cohesion: 0.09
Nodes (15): IAdvertiserScheduledLivesInput, IDayLivesInput, IMonthlyLivesInput, IAdvertiserScheduledLiveOutput, IScheduledLives, IDayLiveOutput, IMonthlyLivesOutput, IAdvertiserScheduledLivesUsecase (+7 more)

### Community 72 - "app.module.ts"
Cohesion: 0.08
Nodes (10): AnalyticsModule, advertiserAnalyticsProvider, AuthModule, CategoryModule, ChannelModule, LiveModule, RESPONSE_MESSAGE, MongoDatabaseModule (+2 more)

### Community 73 - ".getChannels"
Cohesion: 0.09
Nodes (6): GetChannelsInput, GetChannelsOutput, IGetChannelsUseCase, GetChannelsUsecase, UserChannelController, GetChannelsQueryDto

### Community 75 - "ErrorCode"
Cohesion: 0.29
Nodes (5): ErrorCode, ACCESS_DENIED, CHANNEL_BLOCKED, USER_NOT_EXISTS, USER_SUSPENDED

### Community 76 - "ICreatePaymentOutput"
Cohesion: 0.25
Nodes (5): ICreatePaymentInput, ICreatePaymentOutput, ICreatePaymentUsecase, IGatewayCheckout, CreatePaymentUsecase

### Community 78 - ".execute"
Cohesion: 0.16
Nodes (4): ScheduleLiveInput, IScheduleLiveUseCase, ILiveQueue, ScheduleLiveUseCase

### Community 79 - "main.ts"
Cohesion: 0.24
Nodes (3): AppModule, bootstrap(), AppExceptionFilter

### Community 83 - "shared.provoder.ts"
Cohesion: 0.17
Nodes (10): CACHE_BASE_REPO_PORT, GENERATE_OTP_INTERFACE, MAIL_SERVICE_PORT_TOKEN, PASSWORD_HASHER_PORT, RESEND_OTP_USE_CASE, SEND_OTP_USE_CASE, VERIFY_OTP_USE_CASE, GenerateOtpImplCrypto (+2 more)

### Community 88 - "bullmq-live.queue.ts"
Cohesion: 0.43
Nodes (3): LIVE_QUEUE_SERVICE, LIVE_QUEUE_TOKEN, queueProvider

### Community 89 - "OtpVerificationDto"
Cohesion: 0.11
Nodes (5): IResendOtpUseCase, OtpController, GenerateOtpDto, ResendOtpDto, OtpVerificationDto

### Community 91 - "payment.providers.ts"
Cohesion: 0.14
Nodes (14): COMPLETE_PAYMENT_USE_CASE_TOKEN, CREATE_PAYMENT_USE_CASE_TOKEN, EXPIRE_PAYMENT_USE_CASE_TOKEN, GET_TRANSACTION_HISTORY_USE_CASE_TOKEN, HANDLE_PAYMENT_WEBHOOK_USE_CASE_TOKEN, PAYMENT_EXPIRY_QUEUE_TOKEN, PAYMENT_GATEWAY_RESOLVER_TOKEN, PAYMENT_REPOSITORY_TOKEN (+6 more)

### Community 93 - "FileLogger"
Cohesion: 0.15
Nodes (3): FileLogger, LoggerModule, LOGGER_TOKEN

### Community 96 - "ref_class_validator"
Cohesion: 0.05
Nodes (16): SignupAdvertiserUserDto, AdvertiserScheduledLivesDto, SortBy, CATEGORY, CREATED_AT, TIME, TITLE, ALLOWED_STATUS (+8 more)

### Community 104 - "PaymentStatus"
Cohesion: 0.40
Nodes (4): PaymentStatus, CANCELLED, PENDING, SUCCESS

### Community 107 - "USER_REPOSITORY_PORT"
Cohesion: 0.50
Nodes (3): CREATE_NORMAL_USER_PORT, PASSWORD_HASHER_PORT, UPDATE_USER_EMAIL_PORT

## Knowledge Gaps
- **68 isolated node(s):** `PAID`, `NOT_PAID`, `INVALID`, `PENDING`, `SUCCESS` (+63 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 647 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `BadRequestError` connect `BadRequestError` to `ILogger`, `errors/index.ts`, `UserGender`, `channel.module.ts`, `user-repository.impl.ts`, `AppError`, `BaseUser`, `User`, `generate-otp.usecase.ts`, `Email`, `channels/application/inputs/index.ts`, `get-auction-analytics.usecase.ts`, `ICategoryRepo`, `OtpPurpose`, `cancel-scheduled-live.usecase.ts`, `channels/application/inputs/index.ts`, `ILiveRepo`, `.execute`, `AppForbiddenException`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **What connects `PAID`, `NOT_PAID`, `INVALID` to the rest of the system?**
  _68 weakly-connected nodes found - possible missing edges._
- **Should `ILogger` be split into smaller, more focused modules?**
  _Cohesion score 0.0741687979539642 - nodes in this community are weakly interconnected._
- **Why does `BaseUser` connect `BaseUser` to `errors/index.ts`, `UserGender`, `user-repository.impl.ts`, `UserRole`, `BadRequestError`, `IStorageService`, `User`, `get-user-profile.mapper.ts`, `Email`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `errors/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06293706293706294 - nodes in this community are weakly interconnected._
- **Why does `Category` connect `Category` to `errors/index.ts`, `CATEGORY_STATUS`, `ICategoryRepo`, `get-all-categories.impl.ts`, `get-auction-analytics.usecase.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `UserGender` be split into smaller, more focused modules?**
  _Cohesion score 0.1268939393939394 - nodes in this community are weakly interconnected._