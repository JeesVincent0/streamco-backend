# Graph Report - src  (2026-12-15)

## Corpus Check
- 599 files · ~34,498 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2236 nodes · 6296 edges · 115 communities (75 shown, 40 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 201 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0f0cecde`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ILogger
- user/domain/index.ts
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
- UserRole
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
- generate-otp.usecase.ts
- Email
- channels/application/inputs/index.ts
- Channel
- OtpPurpose
- get-all-categories.impl.ts
- ref_nestjs_mongoose
- admin.channel.controller.ts
- auth.module.ts
- channel-analytics.schema.ts
- SucceessResType
- live.repository.ts
- UpdateUserEmailInput
- UpdateUserBasicInput
- LiveAnalytics
- .googleCallBack
- CATEGORY_STATUS
- .updateUserStatus
- create-category.usecase.ts
- category.providers.ts
- AdvertiserScheduledLivesDto
- auth/application/output/index.ts
- BadRequestError
- GetAllChannelsUseCaseInPut
- shared/application/ports/index.ts
- reset-password.usecase.ts
- get-schedule-lives.ts
- get-scheduled-lives.usecase.ts
- Password
- .resetPassword
- .getAllChannels
- auth/presentation/dto/index.ts
- otp/verify-otp.usecase.ts
- .refreshToken
- RegistrationController
- PaymentGateway
- ChannelLiveController
- shared/domain/index.ts
- IChannelRepo
- ChannelRepository
- update-channel-status.usecase.ts
- create-payment.usecase.ts
- IMailService
- CategoryController
- channels/application/inputs/index.ts
- Payment
- live/application/inputs/index.ts
- advertiser-scheduled-lives.usecase.ts
- transform-response.intercepotors.ts
- .getChannels
- .getScheduledLives
- ErrorCode
- VerifyOtpInput
- .createPayment
- .execute
- SignupNormalUserDto
- .getAuctionAnalytics
- IBaseRepositoryPort
- UpdateBasicDto
- shared.provoder.ts
- SignupAdvertiserUserDto
- Time
- .log
- get-user-profile.mapper.ts
- logger/index.ts
- OtpVerificationDto
- tokens.usecase.ts
- payment.providers.ts
- create-id.ts
- FileLogger
- ref_nestjs_common
- ref_class_validator
- BlacklistTokenPort
- UserStatus
- GetChannelsQueryArgsDto
- AppForbiddenException
- ScheduleLiveDto
- update-user-email.usecase.port.ts
- LiveQueueWorker
- Amount
- CreatePaymentDto
- SortBy
- USER_REPOSITORY_PORT
- advertiser.schema.ts
- ResendOtpDto
- SortBy
- GetBaseUserUseCase
- SharedModule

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
- `ScheduleLiveUseCase` --implements--> `IScheduleLiveUseCase`  [EXTRACTED]
  src/modules/live/application/usecase/schedule-live.usecase.ts → src/modules/live/application/ports/in/schedule-live.usecase.port.ts
- `CategoryCheckerImpl` --implements--> `ICategoryChecker`  [EXTRACTED]
  src/modules/category/infrastructure/adapters/category-chack.adapter.ts → src/modules/live/application/ports/out/category-chacker.adapter.port.ts
- `User` --inherits--> `BaseUser`  [EXTRACTED]
  src/modules/user/domain/entity/user.entity.ts → src/modules/user/domain/entity/base-user.entity.ts
- `User` --references--> `UserGender`  [EXTRACTED]
  src/modules/user/domain/entity/user.entity.ts → src/modules/user/domain/enums/user-gender.enum.ts
- `Advertiser` --inherits--> `BaseUser`  [EXTRACTED]
  src/modules/user/domain/entity/advertiser.entity.ts → src/modules/user/domain/entity/base-user.entity.ts

## Import Cycles
- 4-file cycle: `src/modules/user/application/index.ts -> src/modules/user/application/use-cases/index.ts -> src/modules/user/application/use-cases/update-user/index.ts -> src/modules/user/application/use-cases/update-user/update-user-status.usecase.ts -> src/modules/user/application/index.ts`

## Communities (115 total, 40 thin omitted)

### Community 0 - "ILogger"
Cohesion: 0.12
Nodes (12): IGenerateTokenUseCase, IRefreshTokenUseCase, AdminSigninUseCase, SigninUseCase, SignoutUseCase, GenerateTokenUseCase, RefreshTokenUseCase, TokenBlackListUseCase (+4 more)

### Community 1 - "user/domain/index.ts"
Cohesion: 0.12
Nodes (10): AgeRules, ResponseData, TokenPayload, IGetUserProfileUseCase, UserRepositoryPort, GetUserProfileUseCase, UpdateUserAvatarUlrUsecase, UpdateUserStatusUseCase (+2 more)

### Community 3 - "UserGender"
Cohesion: 0.12
Nodes (11): UserGender, FEMALE, MALE, NON_BINARY, PREFER_NOT_TO_SAY, AdvertiserRestoreProps, BaseUserRestoreProps, CreateAdvertiserProps (+3 more)

### Community 4 - "channel.module.ts"
Cohesion: 0.15
Nodes (12): CHANNEL_REPO_TOKEN, GET_ALL_CHANNELS_REPO_TOKEN, GET_ALL_CHANNELS_USE_CASE_TOKEN, GET_BASE_CHANNEL_USE_CASE_TOKEN, GET_CHANNEL_USE_CASE_TOKEN, UPDATE_CHANNEL_IMAGES_USE_CASE, UPDATE_CHANNEL_STATUS_USE_CASE_TOKEN, ChannelOwnershipGuard (+4 more)

### Community 5 - "user-repository.impl.ts"
Cohesion: 0.11
Nodes (11): IGetBaseUserUseCase, Advertiser, AdvertiserMapper, BaseUserMapper, UserMappers, MongoRepository, AdvertiserDiscriminatorUserDocument, BaseUserDocument (+3 more)

### Community 6 - "user.providers.ts"
Cohesion: 0.15
Nodes (20): CHECK_USER_EXISTS_REPO_TOKEN, CREATE_ADVERTISER_USE_CASE_TOKEN, CREATE_USER_USE_CASE_TOKEN, CREATE_USER_WITH_GOOGLE_AUTH_USE_CASE_TOKEN, GET_ALL_USERS_QUERY_IMPL_TOKEN, GET_ALL_USERS_USE_CASE_TOKEN, GET_BASE_USER_USE_CASE_TOKEN, GET_USER_PROFILE_USE_CASE_TOKEN (+12 more)

### Community 8 - "LIVESTATUS"
Cohesion: 0.10
Nodes (14): IDayLiveOutput, LIVESTATUS, CANCELLED, ENDED, LIVE, SCHEDULED, VISIBILITY, PRIVATE (+6 more)

### Community 9 - "signup.provider.ts"
Cohesion: 0.13
Nodes (21): ADMIN_SIGNIN_USE_CASE_TOKEN, AUTH_CACHED_USER_REPOSITORY_PORT_TOKEN, CONFIRM_SIGNUP_USE_CASE_TOKEN, GENERATE_OTP_USE_CASE_TOKEN, GENERATE_TOKEN_USE_CASE_TOKEN, MAIL_SERVICE_PORT_TOKEN, OTP_SERVICE_TOKEN, PASSWORD_HASHER_PORT_TOKEN (+13 more)

### Community 10 - "RefreshToken"
Cohesion: 0.10
Nodes (5): RefreshTokenPort, RefreshToken, MonogodbRefreshTokenRepository, RefreshTokenDocument, RefreshTokenSchema

### Community 11 - "ILiveRepo"
Cohesion: 0.15
Nodes (3): IMonthlyLivesOutput, ILiveRepo, MonthlyLivesUsecase

### Community 12 - "UserRole"
Cohesion: 0.07
Nodes (18): GoogleAuthInPut, GoogleAuthUseCaseOutPut, IGoogleAuthUseCase, GoogleAuthUseCase, IGoogleAuthInput, GetAllUsersInput, IGetBaseUserOutput, ICreateUserWithGoogleAuthUseCase (+10 more)

### Community 13 - "Category"
Cohesion: 0.09
Nodes (4): Category, Slug, CategoryMapper, CategoryRepositoryImplMonogoDB

### Community 14 - "user.controller.ts"
Cohesion: 0.08
Nodes (18): GET_AUCTION_ANALYTICS_USECASE_TOKEN, SCOPE, ADMIN_DELETE, ADMIN_READ, ADMIN_WRITE, ADVERTISER_DELETE, ADVERTISER_READ, ADVERTISER_WRITE (+10 more)

### Community 15 - "channel-live.controller.ts"
Cohesion: 0.08
Nodes (22): AnalyticsModule, advertiserAnalyticsProvider, AuthSecurityModule, CategoryModule, ChannelModule, IsChannelActiveGuard, ADVERTISER_SCHEDULED_LIVE_USE_CASE_TOKEN, CANCEL_SCHEDULED_LIVE_USE_CASE_TOKEN (+14 more)

### Community 16 - "UserController"
Cohesion: 0.18
Nodes (4): Scopes(), UserController, UserResponseMapper, RequestWithUserInterface

### Community 17 - "main.ts"
Cohesion: 0.11
Nodes (6): AppModule, bootstrap(), AppError, UnauthorizedError, AppExceptionFilter, GlobalExceptionFilter

### Community 18 - "auth-security.module.ts"
Cohesion: 0.17
Nodes (5): BLACKLIST_TOKEN_CACKE, TOKEN_SERVICE, RefreshTokenGuard, ResetPasswordTokenGuard, tokenProviders

### Community 19 - "AccessTokenPayload"
Cohesion: 0.14
Nodes (9): TokenServicePort, JwtTokenService, AccessTokenPayload, JwtMeta, RefreshTokenPayload, ResetPasswordPayload, VerifiedAccessTokenPayload, VerifiedRefreshTokenPayload (+1 more)

### Community 20 - "BaseUser"
Cohesion: 0.08
Nodes (4): IUserQuery, BaseUser, GetAllUsersRepository, GetAllUsersDto

### Community 21 - "User"
Cohesion: 0.09
Nodes (11): User, UserContentType, SAFE_MODE, UNRESTRICTED, UserSocialMediaType, FACEBOOK, INSTAGRAM, X (+3 more)

### Community 22 - "ref_nestjs_common"
Cohesion: 0.10
Nodes (8): CLOUDINARY_CLIENT, CloudinaryService, configureCloudinary(), getRequiredEnv(), IMAGE_FORMATS, ImageFormat, StoredCloudinaryAsset, MulterConfigService

### Community 23 - "generate-otp.usecase.ts"
Cohesion: 0.11
Nodes (16): SignupAdvertiserInput, SignupNormalUserInput, GenerateOtpUsecaseOutPut, IGenerateOtpUseCase, ISignupAdvertiserUseCase, ISignupNormalUserUseCase, GenerateOtpUseCase, SignupAdvertiserUseCase (+8 more)

### Community 24 - "Email"
Cohesion: 0.09
Nodes (6): NodemailerService, ICheckUserExists, CreateAdvertiserWithGoogleAuthProps, Email, CheckUserExistsImplMongoRepository, NodemailerService

### Community 25 - "channels/application/inputs/index.ts"
Cohesion: 0.15
Nodes (7): CreateChannelInput, UpdateChannelImagesInput, UpdateChannelImagesOutput, ICreateChannelUseCase, IUpdateChannelImageUsecase, CreateChannelUsecase, UpdateChannelImageUsecase

### Community 27 - "OtpPurpose"
Cohesion: 0.14
Nodes (8): GenerateOtpInput, OtpPurpose, CHANGE_EMAIL, EMAIL_VERIFICATION, REGISTRATION, RESET_PASSWORD, SIGNIN, OtpState

### Community 28 - "get-all-categories.impl.ts"
Cohesion: 0.16
Nodes (9): GetCategoriesInput, CategoriesOuput, CategoriesType, GetCategoriesOuput, Pagination, IGetCategoriesUsecase, ICategoriesQuery, GetCategoriesUsecase (+1 more)

### Community 29 - "ref_nestjs_mongoose"
Cohesion: 0.12
Nodes (11): GetChannelOutPut, GetBaseChannelOutPut, ChannelProps, CHANNEL_STATUS, ACTIVE, BLOCKED, PENDING, ChannelMapper (+3 more)

### Community 30 - "admin.channel.controller.ts"
Cohesion: 0.13
Nodes (10): AdvertiserReponseMappers, IGetAuctionAnalyticsOutput, IGetAuctionAnalyticsUsecase, GetAuctionAnalyticsUsecase, CREATE_CHANNEL_USE_CASE_TOKEN, GET_CHANNELS_USE_CASE_TOKEN, ChannelResponseMappers, ROUTES (+2 more)

### Community 32 - "auth.module.ts"
Cohesion: 0.08
Nodes (10): AuthModule, GoogleAuthGuard, GoogleStrategy, OAuthState, parseOAuthState(), infraProviders, otpProviders, resetPasswordProviders (+2 more)

### Community 33 - "channel-analytics.schema.ts"
Cohesion: 0.15
Nodes (6): ChannelAnalytics, ChannelAnalyticsDocument, ChannelAnalyticsSchema, LiveAnalytics, LiveAnalyticsDocument, LiveAnalyticsSchema

### Community 34 - "SucceessResType"
Cohesion: 0.12
Nodes (9): UpdateCategoryStatusInput, IUpdateCategoryStatusUsecase, UpdateCategoryStatusUsecase, UpdateAvatarUrlType, SocialLinksInput, IUpdateUserAvatarUlrUsecase, IUpdateUserSocialLinksUseCase, UpdateUserSocialLinksUseCase (+1 more)

### Community 35 - "live.repository.ts"
Cohesion: 0.17
Nodes (3): LiveMappers, LiveRepositoryMongooseImpl, LiveDocument

### Community 36 - "UpdateUserEmailInput"
Cohesion: 0.26
Nodes (4): UpdateUserEmailInput, IUpdateUserEmailRepo, UpdateUserEmailMapper, UpdateUserEmailImplMonogoRepository

### Community 37 - "UpdateUserBasicInput"
Cohesion: 0.17
Nodes (6): UpdateUserBasicInput, IUpdateUserBasicRepo, IUpdateUserBasicUseCase, UpdateUserBasicUseCase, UpdateUserBasicMapper, UpdateUserBasicImplMonogoRepository

### Community 38 - "LiveAnalytics"
Cohesion: 0.06
Nodes (5): ChannelAnalytics, LiveAnalytics, AgeGroupMap, GenderMap, Sponsor

### Community 39 - ".googleCallBack"
Cohesion: 0.13
Nodes (5): GOOGLE_AUTH_USE_CASE_TOKEN, AUTH_REDIRECT_MAP, DEFAULT_REDIRECT, GoogleAuthController, RequestWithGoogle

### Community 40 - "CATEGORY_STATUS"
Cohesion: 0.14
Nodes (6): CATEGORY_STATUS, ACTIVE, BLOCKED, CategoryDocument, GetCategoriesDto, UpdateCategoryStatusDto

### Community 42 - "create-category.usecase.ts"
Cohesion: 0.19
Nodes (4): CreateCategoryInput, ICategoryRepo, ICreateCategoryUasecase, CreateCategoryUasecase

### Community 43 - "category.providers.ts"
Cohesion: 0.26
Nodes (8): CATEGORY_REPO_TOKEN, CREATE_CATEGORY_USE_CASE_TOKEN, GET_CATEGORIES_QUERY_TOKEN, GET_CATEGORIES_USE_CASE_TOKEN, UPDATE_CATEGORY_STATUS_USE_CASE_TOKEN, CategoryCheckerImpl, CategorySchema, categoryProviders

### Community 44 - "AdvertiserScheduledLivesDto"
Cohesion: 0.18
Nodes (4): AdvertiserScheduledLivesDto, Order, ASC, DESC

### Community 45 - "auth/application/output/index.ts"
Cohesion: 0.12
Nodes (8): SigninInput, ConfirmRegistrationInput, SigninUseCaseOutPut, IAdminSigninUseCase, IConfirmSignupUserUseCase, ISigninUseCase, ISignoutUseCase, ConfirmSignupUserUseCase

### Community 46 - "BadRequestError"
Cohesion: 0.16
Nodes (3): UserVerificationRule, Gender, BadRequestError

### Community 47 - "GetAllChannelsUseCaseInPut"
Cohesion: 0.21
Nodes (6): GetAllChannelsUseCaseInPut, GetAllChannelsUseCaseOutPut, IGetAllChannelsRepository, IGetAllChannelsUseCase, GetAllChannelsUseCase, GetAllChannelsRepositoryImpl

### Community 48 - "shared/application/ports/index.ts"
Cohesion: 0.12
Nodes (8): GenerateOtpPort, IMailService, passwordHasherPort, ResendOtpInterface, SendOtpInterface, ResendOtpUsecae, SendOtpUseCase, BcryptPasswordHasherImpl

### Community 49 - "reset-password.usecase.ts"
Cohesion: 0.17
Nodes (10): ResetPasswordInput, ResetPasswordUseCaseOutPut, IResetPasswordUseCase, ITokenBlackListUseCase, ResetPasswordUseCase, TOKEN_TYPE, ACCESS_TOKEN, REFRESH_TOKEN (+2 more)

### Community 51 - "get-scheduled-lives.usecase.ts"
Cohesion: 0.16
Nodes (8): IGetScheduledLivesInput, LiveResponseMappers, IScheduledLives, IGetScheduledLives, IGetScheduledLivesOutput, IGetScheduledLivesUsecase, GetScheduledLivesUsecase, IPagination

### Community 55 - "auth/presentation/dto/index.ts"
Cohesion: 0.12
Nodes (3): IdDto, ResetPasswordDto, SignupAdvertiserUserDto

### Community 56 - "otp/verify-otp.usecase.ts"
Cohesion: 0.21
Nodes (5): VerifyOtpUseCaseOutput, IVerifyOtpUseCase, VerifyOtpUseCase, VerifyOtpInput, OtpPolicy

### Community 57 - ".refreshToken"
Cohesion: 0.14
Nodes (3): IRefreshAccessTokenUseCase, RefreshAccessTokenUseCase, RefreshTokenController

### Community 59 - "PaymentGateway"
Cohesion: 0.15
Nodes (8): PaymentGateway, RAZORPAY, STRIPE, PaymentStatus, PENDING, RestorePaymentProps, PaymentModel, PaymentSchema

### Community 60 - "ChannelLiveController"
Cohesion: 0.18
Nodes (3): ChannelLiveController, DayLivesQueryDto, MonthlyLivesQueryDto

### Community 61 - "shared/domain/index.ts"
Cohesion: 0.22
Nodes (4): VerifyResetPasswordOtpInput, IVerifyResetPasswordOtpUseCase, VerifyResetPasswordOtpUseCase, UniqueIdService

### Community 62 - "IChannelRepo"
Cohesion: 0.15
Nodes (5): GetChannelsInput, GetChannelsOutput, IChannelRepo, IGetChannelsUseCase, GetChannelsUsecase

### Community 63 - "ChannelRepository"
Cohesion: 0.19
Nodes (3): ChannelFilterParams, PaginatedChannelsResult, ChannelRepository

### Community 65 - "create-payment.usecase.ts"
Cohesion: 0.17
Nodes (6): ICreatePaymentInput, PaymentResponseMapper, ICreatePaymentOutput, ICreatePaymentUsecase, IPaymentRepo, CreatePaymentUsecase

### Community 66 - "IMailService"
Cohesion: 0.14
Nodes (8): ResendOtpUseCaseOutPut, IMailService, IOtpService, IPasswordHasher, IResendOtpUseCase, ResendOtpUseCase, OtpGenerator, ICacheBaseRepo

### Community 68 - "channels/application/inputs/index.ts"
Cohesion: 0.11
Nodes (6): GetChannelInput, IGetChannelUseCase, IGetBaseChannelUseCase, GetChannelUseCase, GetBaseChannelUseCase, ChannelController

### Community 69 - "Payment"
Cohesion: 0.14
Nodes (4): Payment, PaymentMapper, PaymentRepositoryMongooseImpl, PaymentDocument

### Community 70 - "live/application/inputs/index.ts"
Cohesion: 0.09
Nodes (10): ICancelScheduledLiveInput, IDayLivesInput, IMonthlyLivesInput, ScheduleLiveInput, ICancelScheduledLiveUsecase, IDayLivesUsecase, IMonthlyLivesUsecase, IScheduleLiveUseCase (+2 more)

### Community 71 - "advertiser-scheduled-lives.usecase.ts"
Cohesion: 0.29
Nodes (4): IAdvertiserScheduledLivesInput, IAdvertiserScheduledLiveOutput, IAdvertiserScheduledLivesUsecase, AdvertiserScheduledLivesUsecase

### Community 72 - "transform-response.intercepotors.ts"
Cohesion: 0.20
Nodes (3): RESPONSE_MESSAGE, Response, TransformResponseInterceptor

### Community 73 - ".getChannels"
Cohesion: 0.09
Nodes (3): UserChannelController, CreateChannelDto, GetChannelsQueryDto

### Community 75 - "ErrorCode"
Cohesion: 0.29
Nodes (5): ErrorCode, ACCESS_DENIED, CHANNEL_BLOCKED, USER_NOT_EXISTS, USER_SUSPENDED

### Community 76 - "VerifyOtpInput"
Cohesion: 0.27
Nodes (4): IVerifyOtpEmailUpdateUseCase, VerifyOtpEmailUpdateUseCase, VerifyOtpInterface, VerifyOtpUseCase

### Community 78 - ".execute"
Cohesion: 0.22
Nodes (3): ICategoryChecker, ILiveQueue, ScheduleLiveUseCase

### Community 82 - "UpdateBasicDto"
Cohesion: 0.13
Nodes (3): UpdateBasicDto, UpdateEmailDto, SocialLinksDto

### Community 83 - "shared.provoder.ts"
Cohesion: 0.20
Nodes (9): CACHE_BASE_REPO_PORT, GENERATE_OTP_INTERFACE, MAIL_SERVICE_PORT_TOKEN, PASSWORD_HASHER_PORT, RESEND_OTP_USE_CASE, SEND_OTP_USE_CASE, VERIFY_OTP_USE_CASE, GenerateOtpImplCrypto (+1 more)

### Community 89 - "OtpVerificationDto"
Cohesion: 0.19
Nodes (3): OtpController, GenerateOtpDto, OtpVerificationDto

### Community 91 - "payment.providers.ts"
Cohesion: 0.21
Nodes (3): CREATE_PAYMENT_USE_CASE_TOKEN, PAYMENT_REPOSITORY_TOKEN, paymentProviders

### Community 95 - "ref_nestjs_common"
Cohesion: 0.09
Nodes (9): LIVE_QUEUE_TOKEN, PaymentsModule, HealthController, REDIS_CLIENT, redisProvider, RedisService, CHACHE_REPO_TOKEN, MongoDatabaseModule (+1 more)

### Community 98 - "UserStatus"
Cohesion: 0.22
Nodes (5): UserStatus, ACTIVE, DELETED, SUSPENDED, UpdateUserStatusDto

### Community 102 - "update-user-email.usecase.port.ts"
Cohesion: 0.40
Nodes (3): SucceessOtpSend, IUpdateUserEmailUseCase, UpdateUserEmailUseCase

### Community 106 - "SortBy"
Cohesion: 0.40
Nodes (5): SortBy, CATEGORY, CREATED_AT, TIME, TITLE

### Community 107 - "USER_REPOSITORY_PORT"
Cohesion: 0.40
Nodes (4): CREATE_NORMAL_USER_PORT, PASSWORD_HASHER_PORT, UPDATE_USER_EMAIL_PORT, USER_REPOSITORY_PORT

### Community 110 - "SortBy"
Cohesion: 0.50
Nodes (4): SortBy, CREATED_AT, TIME, TITLE

## Knowledge Gaps
- **63 isolated node(s):** `CREATE`, `REVOKE`, `ADMIN`, `ADVERTISER`, `USER` (+58 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 541 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `BadRequestError` connect `BadRequestError` to `user/domain/index.ts`, `UserGender`, `channel.module.ts`, `user-repository.impl.ts`, `ILiveRepo`, `Category`, `main.ts`, `BaseUser`, `User`, `Email`, `channels/application/inputs/index.ts`, `OtpPurpose`, `admin.channel.controller.ts`, `.execute`, `SucceessResType`, `create-category.usecase.ts`, `reset-password.usecase.ts`, `Password`, `otp/verify-otp.usecase.ts`, `update-channel-status.usecase.ts`, `IMailService`, `channels/application/inputs/index.ts`, `live/application/inputs/index.ts`, `.execute`, `.log`, `AppForbiddenException`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **What connects `CREATE`, `REVOKE`, `ADMIN` to the rest of the system?**
  _63 weakly-connected nodes found - possible missing edges._
- **Should `ILogger` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Why does `Live` connect `Live` to `user/domain/index.ts`, `live.repository.ts`, `live/application/inputs/index.ts`, `advertiser-scheduled-lives.usecase.ts`, `LIVESTATUS`, `ILiveRepo`, `.execute`, `get-scheduled-lives.usecase.ts`, `Time`, `admin.channel.controller.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `user/domain/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12142857142857143 - nodes in this community are weakly interconnected._
- **Why does `Channel` connect `Channel` to `update-channel-status.usecase.ts`, `channels/application/inputs/index.ts`, `GetAllChannelsUseCaseInPut`, `.getAllChannels`, `admin.channel.controller.ts`, `channels/application/inputs/index.ts`, `ref_nestjs_mongoose`, `IChannelRepo`, `ChannelRepository`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `UserGender` be split into smaller, more focused modules?**
  _Cohesion score 0.1173054587688734 - nodes in this community are weakly interconnected._