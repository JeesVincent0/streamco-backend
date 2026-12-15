# Graph Report - src  (2026-12-15)

## Corpus Check
- 599 files · ~34,495 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2234 nodes · 6299 edges · 106 communities (72 shown, 34 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 202 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c76bfdf0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ILogger
- Email
- RedisAuthCachedUserRepository
- UserGender
- channel.module.ts
- user-repository.impl.ts
- user.providers.ts
- Live
- LIVESTATUS
- signup.provider.ts
- RefreshToken
- ILiveRepo
- user/domain/index.ts
- Category
- user.controller.ts
- channel-live.controller.ts
- UserController
- main.ts
- auth-security.module.ts
- AccessTokenPayload
- BaseUser
- User
- ref_nestjs_common
- confirm-signup-user.usecase.ts
- SCOPE
- update-channel-images.usecase.ts
- Channel
- OtpPurpose
- get-all-categories.impl.ts
- CHANNEL_STATUS
- get-auction-analytics.usecase.ts
- auth.module.ts
- ref_nestjs_mongoose
- SucceessResType
- live.repository.ts
- UpdateUserEmailInput
- UpdateUserBasicInput
- LiveAnalytics
- .googleCallBack
- CATEGORY_STATUS
- .updateUserStatus
- category/application/ports/index.ts
- category.providers.ts
- AdvertiserScheduledLivesDto
- channel-live.dto.ts/index.ts
- BadRequestError
- GetAllChannelsUseCaseInPut
- get-scheduled-lives.usecase.ts
- create-user-with-google-auth.usecase.ts
- get-schedule-lives.ts
- live/application/outputs/index.ts
- Password
- .resetPassword
- .getAllChannels
- auth/presentation/dto/index.ts
- .execute
- .refreshToken
- RegistrationController
- PaymentGateway
- ChannelLiveController
- CategoryDocument
- channels/application/output/index.ts
- channel.repository.ts
- IChannelRepo
- create-payment.usecase.ts
- IMailService
- CategoryController
- channels/application/inputs/index.ts
- Payment
- live/application/inputs/index.ts
- user/application/inputs/index.ts
- app.module.ts
- IStorageService
- .getScheduledLives
- active-user.guard.ts
- VerifyOtpInput
- .createPayment
- update-user-social-links.usecase.ts
- SignupNormalUserDto
- CreateChannelDto
- GetChannelsQueryDto
- UpdateBasicDto
- shared.provoder.ts
- SignupAdvertiserUserDto
- Time
- .execute
- CloudinaryService
- live.worker.queue.ts
- OtpVerificationDto
- tokens.usecase.ts
- payment.providers.ts
- create-id.ts
- FileLogger
- RedisService
- ref_class_validator
- BlacklistTokenPort
- UserStatus
- google.strategy.ts
- modules_user_domain_index_userstatus
- ScheduleLiveDto
- LiveQueueWorker
- Amount

## God Nodes (most connected - your core abstractions)
1. `BadRequestError` - 94 edges
2. `Live` - 77 edges
3. `BaseUser` - 70 edges
4. `Channel` - 65 edges
5. `Email` - 56 edges
6. `ILogger` - 54 edges
7. `UserRole` - 48 edges
8. `ERROR_MESSAGES` - 45 edges
9. `User` - 43 edges
10. `UserRepositoryPort` - 43 edges

## Surprising Connections (you probably didn't know these)
- `ICreatePaymentInput` --references--> `PaymentGateway`  [EXTRACTED]
  src/modules/payments/application/inputs/create-payment.input.ts → src/modules/payments/domain/enums/payment-gateway.enum.ts
- `ICreatePaymentOutput` --references--> `PaymentGateway`  [EXTRACTED]
  src/modules/payments/application/outputs/create-payment.output.ts → src/modules/payments/domain/enums/payment-gateway.enum.ts
- `ICreatePaymentOutput` --references--> `PaymentStatus`  [EXTRACTED]
  src/modules/payments/application/outputs/create-payment.output.ts → src/modules/payments/domain/enums/payment-status.enum.ts
- `PaymentRepositoryMongooseImpl` --implements--> `IPaymentRepo`  [EXTRACTED]
  src/modules/payments/infrastructure/repository/payment.repository.ts → src/modules/payments/application/ports/out/payment.repo.port.ts
- `CreatePaymentProps` --references--> `PaymentGateway`  [EXTRACTED]
  src/modules/payments/domain/interfaces/create-payment.input.ts → src/modules/payments/domain/enums/payment-gateway.enum.ts

## Import Cycles
- 4-file cycle: `src/modules/user/application/index.ts -> src/modules/user/application/use-cases/index.ts -> src/modules/user/application/use-cases/update-user/index.ts -> src/modules/user/application/use-cases/update-user/update-user-status.usecase.ts -> src/modules/user/application/index.ts`

## Communities (106 total, 34 thin omitted)

### Community 0 - "ILogger"
Cohesion: 0.08
Nodes (25): IGenerateTokenUseCase, IGoogleAuthUseCase, IRefreshTokenUseCase, IResetPasswordUseCase, ISignoutUseCase, ITokenBlackListUseCase, ResetPasswordUseCase, GoogleAuthUseCase (+17 more)

### Community 1 - "Email"
Cohesion: 0.06
Nodes (20): VerifyOtpUseCase, AgeRules, VerifyPassword, CreateAdvertiserUserInput, CreateNormalUserInput, CreateUserOutPut, UpdateUserEmailUseCase, CreateAdvertiserWithGoogleAuthProps (+12 more)

### Community 3 - "UserGender"
Cohesion: 0.13
Nodes (12): UserGender, FEMALE, MALE, NON_BINARY, PREFER_NOT_TO_SAY, AdvertiserRestoreProps, BaseUserRestoreProps, CreateAdvertiserProps (+4 more)

### Community 4 - "channel.module.ts"
Cohesion: 0.18
Nodes (13): CHANNEL_REPO_TOKEN, CREATE_CHANNEL_USE_CASE_TOKEN, GET_ALL_CHANNELS_REPO_TOKEN, GET_ALL_CHANNELS_USE_CASE_TOKEN, GET_BASE_CHANNEL_USE_CASE_TOKEN, GET_CHANNEL_USE_CASE_TOKEN, GET_CHANNELS_USE_CASE_TOKEN, UPDATE_CHANNEL_IMAGES_USE_CASE (+5 more)

### Community 5 - "user-repository.impl.ts"
Cohesion: 0.13
Nodes (10): Advertiser, AdvertiserMapper, BaseUserMapper, UserMappers, MongoRepository, AdvertiserDiscriminatorUserDocument, BaseUserDocument, UserDiscriminatorUserDocument (+2 more)

### Community 6 - "user.providers.ts"
Cohesion: 0.12
Nodes (25): CREATE_NORMAL_USER_PORT, PASSWORD_HASHER_PORT, UPDATE_USER_EMAIL_PORT, USER_REPOSITORY_PORT, CHECK_USER_EXISTS_REPO_TOKEN, CREATE_ADVERTISER_USE_CASE_TOKEN, CREATE_USER_USE_CASE_TOKEN, CREATE_USER_WITH_GOOGLE_AUTH_USE_CASE_TOKEN (+17 more)

### Community 8 - "LIVESTATUS"
Cohesion: 0.10
Nodes (13): LIVESTATUS, CANCELLED, ENDED, LIVE, SCHEDULED, VISIBILITY, PRIVATE, PUBLIC (+5 more)

### Community 9 - "signup.provider.ts"
Cohesion: 0.13
Nodes (22): ADMIN_SIGNIN_USE_CASE_TOKEN, AUTH_CACHED_USER_REPOSITORY_PORT_TOKEN, CONFIRM_SIGNUP_USE_CASE_TOKEN, GENERATE_OTP_USE_CASE_TOKEN, GENERATE_TOKEN_USE_CASE_TOKEN, MAIL_SERVICE_PORT_TOKEN, OTP_SERVICE_TOKEN, PASSWORD_HASHER_PORT_TOKEN (+14 more)

### Community 10 - "RefreshToken"
Cohesion: 0.10
Nodes (5): RefreshTokenPort, RefreshToken, MonogodbRefreshTokenRepository, RefreshTokenDocument, RefreshTokenSchema

### Community 11 - "ILiveRepo"
Cohesion: 0.09
Nodes (9): IMonthlyLivesInput, IMonthlyLivesOutput, IMonthlyLivesUsecase, ICategoryChecker, ILiveRepo, MonthlyLivesUsecase, ScheduleLiveUseCase, IBaseRepositoryPort (+1 more)

### Community 12 - "user/domain/index.ts"
Cohesion: 0.10
Nodes (9): GoogleAuthUseCaseOutPut, ResetPasswordUseCaseOutPut, IGetBaseUserOutput, UserRole, ADMIN, ADVERTISER, USER, GetUserProfileMapper (+1 more)

### Community 13 - "Category"
Cohesion: 0.09
Nodes (6): ICategoryRepo, CreateCategoryUasecase, Category, Slug, CategoryMapper, CategoryRepositoryImplMonogoDB

### Community 14 - "user.controller.ts"
Cohesion: 0.17
Nodes (8): Scopes(), AccessTokenGuard, ScopeGuard, ChannelResponseMappers, ROUTES, SUCCESS_MESSAGE, ResponseMessage(), STORAGE_SERVICE_PORT_TOKEN

### Community 15 - "channel-live.controller.ts"
Cohesion: 0.09
Nodes (20): GET_AUCTION_ANALYTICS_USECASE_TOKEN, advertiserAnalyticsProvider, CategoryModule, ChannelModule, ADVERTISER_SCHEDULED_LIVE_USE_CASE_TOKEN, CANCEL_SCHEDULED_LIVE_USE_CASE_TOKEN, DAY_LIVES_USE_CASE_TOKEN, GET_SCHEDULED_LIVE_USE_CASE_TOKEN (+12 more)

### Community 16 - "UserController"
Cohesion: 0.13
Nodes (3): UserController, UpdateEmailDto, SocialLinksDto

### Community 17 - "main.ts"
Cohesion: 0.13
Nodes (5): AppModule, bootstrap(), AppError, AppExceptionFilter, GlobalExceptionFilter

### Community 18 - "auth-security.module.ts"
Cohesion: 0.20
Nodes (6): BLACKLIST_TOKEN_CACKE, TOKEN_SERVICE, RefreshTokenGuard, ResetPasswordTokenGuard, tokenProviders, UnauthorizedError

### Community 19 - "AccessTokenPayload"
Cohesion: 0.17
Nodes (9): ResetPasswordInput, JwtTokenService, AccessTokenPayload, JwtMeta, RefreshTokenPayload, ResetPasswordPayload, VerifiedAccessTokenPayload, VerifiedRefreshTokenPayload (+1 more)

### Community 21 - "User"
Cohesion: 0.08
Nodes (11): User, UserContentType, SAFE_MODE, UNRESTRICTED, UserSocialMediaType, FACEBOOK, INSTAGRAM, X (+3 more)

### Community 22 - "ref_nestjs_common"
Cohesion: 0.14
Nodes (7): CLOUDINARY_CLIENT, configureCloudinary(), getRequiredEnv(), IMAGE_FORMATS, ImageFormat, StoredCloudinaryAsset, MulterConfigService

### Community 23 - "confirm-signup-user.usecase.ts"
Cohesion: 0.07
Nodes (24): GenerateOtpInput, SigninInput, ConfirmRegistrationInput, SignupAdvertiserInput, SignupNormalUserInput, SigninUseCaseOutPut, GenerateOtpUsecaseOutPut, IPasswordHasher (+16 more)

### Community 24 - "SCOPE"
Cohesion: 0.13
Nodes (12): SCOPE, ADMIN_DELETE, ADMIN_READ, ADMIN_WRITE, ADVERTISER_DELETE, ADVERTISER_READ, ADVERTISER_WRITE, USER_DELETE (+4 more)

### Community 25 - "update-channel-images.usecase.ts"
Cohesion: 0.27
Nodes (4): UpdateChannelImagesInput, UpdateChannelImagesOutput, IUpdateChannelImageUsecase, UpdateChannelImageUsecase

### Community 27 - "OtpPurpose"
Cohesion: 0.07
Nodes (15): VerifyResetPasswordOtpInput, VerifyOtpUseCaseOutput, IVerifyOtpUseCase, VerifyResetPasswordOtpUseCase, OtpPurpose, CHANGE_EMAIL, EMAIL_VERIFICATION, REGISTRATION (+7 more)

### Community 28 - "get-all-categories.impl.ts"
Cohesion: 0.15
Nodes (9): GetCategoriesInput, CategoriesOuput, CategoriesType, GetCategoriesOuput, Pagination, IGetCategoriesUsecase, ICategoriesQuery, GetCategoriesUsecase (+1 more)

### Community 29 - "CHANNEL_STATUS"
Cohesion: 0.12
Nodes (9): GetChannelOutPut, GetBaseChannelOutPut, IUpdateChannelStatusUseCase, ChannelProps, CHANNEL_STATUS, ACTIVE, BLOCKED, PENDING (+1 more)

### Community 30 - "get-auction-analytics.usecase.ts"
Cohesion: 0.12
Nodes (5): AdvertiserReponseMappers, IGetAuctionAnalyticsOutput, IGetAuctionAnalyticsUsecase, GetAuctionAnalyticsUsecase, AdvertiserAnalyticsController

### Community 32 - "auth.module.ts"
Cohesion: 0.10
Nodes (9): GOOGLE_AUTH_USE_CASE_TOKEN, GoogleAuthGuard, AUTH_REDIRECT_MAP, DEFAULT_REDIRECT, otpProviders, resetPasswordProviders, signupProvider, AuthSecurityModule (+1 more)

### Community 33 - "ref_nestjs_mongoose"
Cohesion: 0.09
Nodes (9): ChannelAnalytics, ChannelAnalyticsDocument, ChannelAnalyticsSchema, LiveAnalytics, LiveAnalyticsDocument, LiveAnalyticsSchema, ICheckUserExists, CheckUserExistsImplMongoRepository (+1 more)

### Community 34 - "SucceessResType"
Cohesion: 0.30
Nodes (4): UpdateAvatarUrlType, IUpdateUserAvatarUlrUsecase, UpdateUserAvatarUlrUsecase, SucceessResType

### Community 35 - "live.repository.ts"
Cohesion: 0.15
Nodes (3): LiveMappers, LiveRepositoryMongooseImpl, LiveDocument

### Community 36 - "UpdateUserEmailInput"
Cohesion: 0.16
Nodes (6): UpdateUserEmailInput, SucceessOtpSend, IUpdateUserEmailRepo, IUpdateUserEmailUseCase, UpdateUserEmailMapper, UpdateUserEmailImplMonogoRepository

### Community 37 - "UpdateUserBasicInput"
Cohesion: 0.18
Nodes (6): UpdateUserBasicInput, IUpdateUserBasicRepo, IUpdateUserBasicUseCase, UpdateUserBasicUseCase, UpdateUserBasicMapper, UpdateUserBasicImplMonogoRepository

### Community 38 - "LiveAnalytics"
Cohesion: 0.06
Nodes (5): ChannelAnalytics, LiveAnalytics, AgeGroupMap, GenderMap, Sponsor

### Community 39 - ".googleCallBack"
Cohesion: 0.16
Nodes (3): GoogleAuthInPut, GoogleAuthController, RequestWithGoogle

### Community 40 - "CATEGORY_STATUS"
Cohesion: 0.14
Nodes (5): CATEGORY_STATUS, ACTIVE, BLOCKED, CreateCategoryDto, UpdateCategoryStatusDto

### Community 42 - "category/application/ports/index.ts"
Cohesion: 0.27
Nodes (3): UpdateCategoryStatusInput, IUpdateCategoryStatusUsecase, UpdateCategoryStatusUsecase

### Community 43 - "category.providers.ts"
Cohesion: 0.18
Nodes (9): CATEGORY_REPO_TOKEN, CREATE_CATEGORY_USE_CASE_TOKEN, GET_CATEGORIES_QUERY_TOKEN, GET_CATEGORIES_USE_CASE_TOKEN, UPDATE_CATEGORY_STATUS_USE_CASE_TOKEN, CategoryCheckerImpl, CategorySchema, categoryProviders (+1 more)

### Community 44 - "AdvertiserScheduledLivesDto"
Cohesion: 0.12
Nodes (9): AdvertiserScheduledLivesDto, SortBy, CATEGORY, CREATED_AT, TIME, TITLE, Order, ASC (+1 more)

### Community 46 - "BadRequestError"
Cohesion: 0.14
Nodes (4): GetBaseUserUseCase, UserVerificationRule, Gender, BadRequestError

### Community 47 - "GetAllChannelsUseCaseInPut"
Cohesion: 0.31
Nodes (5): GetAllChannelsUseCaseInPut, GetAllChannelsUseCaseOutPut, IGetAllChannelsRepository, IGetAllChannelsUseCase, GetAllChannelsUseCase

### Community 48 - "get-scheduled-lives.usecase.ts"
Cohesion: 0.33
Nodes (4): IGetScheduledLivesInput, IGetScheduledLivesOutput, IGetScheduledLivesUsecase, GetScheduledLivesUsecase

### Community 49 - "create-user-with-google-auth.usecase.ts"
Cohesion: 0.29
Nodes (3): IGoogleAuthInput, ICreateUserWithGoogleAuthUseCase, CreateUserWithGoogleAuthUseCase

### Community 50 - "get-schedule-lives.ts"
Cohesion: 0.12
Nodes (7): ALLOWED_STATUS, AllowedStatus, GetScheduledLivesDto, SortBy, CREATED_AT, TIME, TITLE

### Community 51 - "live/application/outputs/index.ts"
Cohesion: 0.12
Nodes (8): IAdvertiserScheduledLivesInput, LiveResponseMappers, IAdvertiserScheduledLiveOutput, IScheduledLives, IGetScheduledLives, IAdvertiserScheduledLivesUsecase, AdvertiserScheduledLivesUsecase, IPagination

### Community 52 - "Password"
Cohesion: 0.14
Nodes (4): BcryptPasswordHasherImpl, Password, passwordHasherPort, BcryptPasswordHasherImpl

### Community 53 - ".resetPassword"
Cohesion: 0.13
Nodes (3): IVerifyResetPasswordOtpUseCase, ResetPasswordController, VerifyResetPasswordOtpDto

### Community 55 - "auth/presentation/dto/index.ts"
Cohesion: 0.12
Nodes (3): IdDto, SigninDto, SignupAdvertiserUserDto

### Community 59 - "PaymentGateway"
Cohesion: 0.15
Nodes (7): PaymentGateway, RAZORPAY, STRIPE, PaymentStatus, PENDING, RestorePaymentProps, PaymentModel

### Community 60 - "ChannelLiveController"
Cohesion: 0.16
Nodes (3): ScheduleLiveInput, IScheduleLiveUseCase, ChannelLiveController

### Community 62 - "channels/application/output/index.ts"
Cohesion: 0.29
Nodes (4): GetChannelsInput, GetChannelsOutput, IGetChannelsUseCase, GetChannelsUsecase

### Community 63 - "channel.repository.ts"
Cohesion: 0.11
Nodes (9): ChannelFilterParams, PaginatedChannelsResult, ChannelMapper, ChannelRepository, IFilter, GetAllChannelsRepositoryImpl, ChannelDocument, ChannelModel (+1 more)

### Community 64 - "IChannelRepo"
Cohesion: 0.12
Nodes (5): CreateChannelInput, ICreateChannelUseCase, IChannelRepo, UpdateChannelStatusUseCase, CreateChannelUsecase

### Community 65 - "create-payment.usecase.ts"
Cohesion: 0.17
Nodes (6): ICreatePaymentInput, PaymentResponseMapper, ICreatePaymentOutput, ICreatePaymentUsecase, IPaymentRepo, CreatePaymentUsecase

### Community 66 - "IMailService"
Cohesion: 0.08
Nodes (8): ResendOtpUseCaseOutPut, IMailService, IOtpService, IResendOtpUseCase, ResendOtpUseCase, NodemailerService, OtpGenerator, GenerateOtpImplCrypto

### Community 67 - "CategoryController"
Cohesion: 0.13
Nodes (4): CreateCategoryInput, ICreateCategoryUasecase, CategoryController, GetCategoriesDto

### Community 68 - "channels/application/inputs/index.ts"
Cohesion: 0.12
Nodes (6): GetChannelInput, IGetChannelUseCase, IGetBaseChannelUseCase, GetChannelUseCase, GetBaseChannelUseCase, ChannelController

### Community 69 - "Payment"
Cohesion: 0.14
Nodes (4): Payment, PaymentMapper, PaymentRepositoryMongooseImpl, PaymentDocument

### Community 70 - "live/application/inputs/index.ts"
Cohesion: 0.15
Nodes (7): ICancelScheduledLiveInput, IDayLivesInput, IDayLiveOutput, ICancelScheduledLiveUsecase, IDayLivesUsecase, CancelScheduledLiveUsecase, DayLivesUsecase

### Community 71 - "user/application/inputs/index.ts"
Cohesion: 0.13
Nodes (7): GetAllUsersInput, IGetAllUsersUseCase, IUserQuery, GetAllUsersUseCase, normalizeGetUsersQuery(), GetAllUsersRepository, GetAllUsersDto

### Community 72 - "app.module.ts"
Cohesion: 0.10
Nodes (7): AnalyticsModule, AuthModule, PaymentsModule, RESPONSE_MESSAGE, MongoDatabaseModule, Response, TransformResponseInterceptor

### Community 73 - "IStorageService"
Cohesion: 0.15
Nodes (3): UserChannelController, UserResponseMapper, IStorageService

### Community 75 - "active-user.guard.ts"
Cohesion: 0.13
Nodes (9): IsChannelActiveGuard, AppForbiddenException, ErrorCode, ACCESS_DENIED, CHANNEL_BLOCKED, USER_NOT_EXISTS, USER_SUSPENDED, ActiveUserGuard (+1 more)

### Community 76 - "VerifyOtpInput"
Cohesion: 0.33
Nodes (4): IVerifyOtpEmailUpdateUseCase, VerifyOtpEmailUpdateUseCase, VerifyOtpInput, VerifyOtpInterface

### Community 78 - "update-user-social-links.usecase.ts"
Cohesion: 0.26
Nodes (3): SocialLinksInput, IUpdateUserSocialLinksUseCase, UpdateUserSocialLinksUseCase

### Community 83 - "shared.provoder.ts"
Cohesion: 0.21
Nodes (9): CACHE_BASE_REPO_PORT, GENERATE_OTP_INTERFACE, MAIL_SERVICE_PORT_TOKEN, PASSWORD_HASHER_PORT, RESEND_OTP_USE_CASE, SEND_OTP_USE_CASE, VERIFY_OTP_USE_CASE, sharedProvider (+1 more)

### Community 88 - "live.worker.queue.ts"
Cohesion: 0.29
Nodes (4): LOG_CONTEXT, REDIS_CLIENT, redisProvider, CHACHE_REPO_TOKEN

### Community 89 - "OtpVerificationDto"
Cohesion: 0.17
Nodes (3): OtpController, ResendOtpDto, OtpVerificationDto

### Community 91 - "payment.providers.ts"
Cohesion: 0.21
Nodes (4): CREATE_PAYMENT_USE_CASE_TOKEN, PAYMENT_REPOSITORY_TOKEN, PaymentSchema, paymentProviders

### Community 93 - "FileLogger"
Cohesion: 0.15
Nodes (3): FileLogger, LoggerModule, LOGGER_TOKEN

### Community 98 - "UserStatus"
Cohesion: 0.20
Nodes (5): UserStatus, ACTIVE, DELETED, SUSPENDED, UpdateUserStatusDto

### Community 99 - "google.strategy.ts"
Cohesion: 0.25
Nodes (3): GoogleStrategy, OAuthState, parseOAuthState()

## Knowledge Gaps
- **63 isolated node(s):** `RAZORPAY`, `STRIPE`, `PENDING`, `CREATE`, `REVOKE` (+58 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 539 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Live` connect `Live` to `ILogger`, `live.repository.ts`, `live/application/inputs/index.ts`, `LIVESTATUS`, `ILiveRepo`, `get-scheduled-lives.usecase.ts`, `live/application/outputs/index.ts`, `Time`, `.execute`, `get-auction-analytics.usecase.ts`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **What connects `RAZORPAY`, `STRIPE`, `PENDING` to the rest of the system?**
  _63 weakly-connected nodes found - possible missing edges._
- **Should `ILogger` be split into smaller, more focused modules?**
  _Cohesion score 0.08340649692712906 - nodes in this community are weakly interconnected._
- **Why does `BadRequestError` connect `BadRequestError` to `ILogger`, `Email`, `UserGender`, `channel.module.ts`, `user-repository.impl.ts`, `ILiveRepo`, `Category`, `main.ts`, `BaseUser`, `User`, `CHANNEL_STATUS`, `get-auction-analytics.usecase.ts`, `.execute`, `SucceessResType`, `category/application/ports/index.ts`, `Password`, `.execute`, `IChannelRepo`, `IMailService`, `channels/application/inputs/index.ts`, `live/application/inputs/index.ts`, `active-user.guard.ts`, `update-user-social-links.usecase.ts`, `.execute`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `Email` be split into smaller, more focused modules?**
  _Cohesion score 0.06390977443609022 - nodes in this community are weakly interconnected._
- **Why does `ILogger` connect `ILogger` to `Email`, `IMailService`, `SucceessResType`, `modules_user_domain_index_userstatus`, `user.providers.ts`, `LiveQueueWorker`, `signup.provider.ts`, `ILiveRepo`, `active-user.guard.ts`, `BadRequestError`, `channel-live.controller.ts`, `shared.provoder.ts`, `.execute`, `confirm-signup-user.usecase.ts`, `live.worker.queue.ts`, `FileLogger`, `.execute`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `RedisAuthCachedUserRepository` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._