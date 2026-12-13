# Graph Report - src  (2026-12-13)

## Corpus Check
- Corpus is ~33,281 words - fits in a single context window. You may not need a graph.

## Summary
- 2115 nodes · 6024 edges · 95 communities (67 shown, 28 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 201 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Health
- Warning: 134 dangling-endpoint edges were found; 0 edges had missing endpoints and 0 self-loops.
- The undirected graph collapsed 652 edges that shared endpoint pairs (627 distinct directed pairs). Review the source edges before relying on affected relationships.

## Community Hubs (Navigation)
- Authentication Use Cases
- OTP and Shared Ports
- Live Queue and Redis
- User Domain Models
- Channel Module Wiring
- User Persistence
- User Provider Wiring
- Live Entity Rules
- Live Value Objects
- Authentication Providers
- Refresh Token Persistence
- Live Application Ports
- User Roles and OAuth
- Category Domain and Repository
- Guards and Controllers
- Feature Module Providers
- User HTTP Controllers
- Bootstrap and Exceptions
- Password Reset Guards
- JWT Token Contracts
- Base User Domain
- Email Delivery
- Cloudinary Storage
- Signup Use Cases
- Scope Authorization
- Channel Image Updates
- Channel Domain Rules
- OTP HTTP Endpoints
- Category Queries
- Channel Status and Queries
- Advertiser Analytics
- Authentication Logging
- Google OAuth Flow
- Analytics Persistence
- Channel Creation Responses
- Live Mongo Persistence
- Email Update Flow
- Basic Profile Updates
- Live Analytics Metrics
- Google Authentication Use Case
- Category DTO Validation
- Admin User Operations
- Category Application Ports
- Category Module Wiring
- Advertiser Live Queries
- Live Scheduling DTOs
- User Verification Rules
- Admin Channel Queries
- Scheduled Live Mapping
- User Creation Contracts
- Scheduled Live Validation
- Analytics Domain Models
- Password Hashing
- Password Reset Endpoints
- Admin Channel Endpoints
- Authentication DTO Validation
- User Creation Flow
- Refresh Token Endpoint
- Authentication Controller
- Live Scheduling Use Case
- Live Calendar Endpoints
- Category Mongo Queries
- Channel Browsing Use Case
- Channel Repository
- Channel Analytics Metrics
- Repository Use Cases
- OTP Service Contracts
- Category HTTP Endpoints
- Channel Persistence Mapping
- Reset OTP Verification
- Daily Live Queries
- User List Use Case
- Signup Confirmation Contracts
- Admin User Query Repository
- Advertiser Live Endpoint
- Channel Activity Guard
- Email OTP Verification
- Shared Mongo Repository
- Social Link Updates
- User Signup Validation
- Channel Creation Validation
- Channel Query Validation
- Profile Update Validation
- Authorization Error Codes
- Advertiser Signup Validation
- Live Time Value Object
- BullMQ Live Queue
- Avatar Update Flow
- Advertiser Signup DTO
- OTP Resend Validation
- OTP Use Case Tokens
- Channel Mongoose Schema
- Unique ID Generation
- Logger Module

## God Nodes (most connected - your core abstractions)
1. `BadRequestError` - 94 edges
2. `Live` - 77 edges
3. `BaseUser` - 70 edges
4. `Channel` - 65 edges
5. `Email` - 56 edges
6. `ILogger` - 54 edges
7. `UserRole` - 48 edges
8. `ERROR_MESSAGES` - 44 edges
9. `UserRepositoryPort` - 43 edges
10. `User` - 43 edges

## Surprising Connections (you probably didn't know these)
- `bootstrap()` --calls--> `AppExceptionFilter`  [EXTRACTED]
  main.ts → shared/filters/app-exception.filter.ts
- `ResetPasswordInput` --references--> `ResetPasswordPayload`  [EXTRACTED]
  modules/auth/application/inputs/reset-password/reset-password.input.ts → shared/interfaces/token-type.ts
- `OtpVerificationDto` --references--> `OtpPurpose`  [EXTRACTED]
  shared/presentation/dto/verify-otp.dto.ts → modules/auth/domain/enums/otp-purpose.enum.ts
- `ICategoryRepo` --inherits--> `IBaseRepositoryPort`  [EXTRACTED]
  modules/category/application/ports/category-repository.port.ts → shared/application/ports/base-repository.port.ts
- `IGetScheduledLivesOutput` --references--> `IPagination`  [EXTRACTED]
  modules/live/application/outputs/get-schedules-lives.output.ts → shared/application/output/pagination.output.ts

## Import Cycles
- 4-file cycle: `modules/user/application/index.ts -> modules/user/application/use-cases/index.ts -> modules/user/application/use-cases/update-user/index.ts -> modules/user/application/use-cases/update-user/update-user-status.usecase.ts -> modules/user/application/index.ts`

## Communities (95 total, 28 thin omitted)

### Authentication Use Cases - "Authentication Use Cases"
Cohesion: 0.08
Nodes (21): ResendOtpUseCaseOutPut, IGenerateTokenUseCase, IRefreshTokenUseCase, ITokenBlackListUseCase, SigninUseCase, ConfirmSignupUserUseCase, GenerateTokenUseCase, RefreshTokenUseCase (+13 more)

### OTP and Shared Ports - "OTP and Shared Ports"
Cohesion: 0.07
Nodes (18): VerifyOtpUseCaseOutput, OtpPurpose, CHANGE_EMAIL, EMAIL_VERIFICATION, REGISTRATION, RESET_PASSWORD, SIGNIN, VerifyOtpInput (+10 more)

### Live Queue and Redis - "Live Queue and Redis"
Cohesion: 0.06
Nodes (12): BlacklistTokenService, LIVE_QUEUE_SERVICE, LiveQueueWorker, LIVE_QUEUE_TOKEN, queueProvider, LOG_CONTEXT, HealthController, REDIS_CLIENT (+4 more)

### User Domain Models - "User Domain Models"
Cohesion: 0.08
Nodes (19): UserContentType, SAFE_MODE, UNRESTRICTED, UserSocialMediaType, FACEBOOK, INSTAGRAM, X, YOUTUBE (+11 more)

### Channel Module Wiring - "Channel Module Wiring"
Cohesion: 0.07
Nodes (21): GetChannelInput, IGetChannelUseCase, IUpdateChannelStatusUseCase, IChannelRepo, IGetBaseChannelUseCase, CHANNEL_REPO_TOKEN, CREATE_CHANNEL_USE_CASE_TOKEN, GET_ALL_CHANNELS_REPO_TOKEN (+13 more)

### User Persistence - "User Persistence"
Cohesion: 0.08
Nodes (13): IGetBaseUserUseCase, GetBaseUserUseCase, Advertiser, User, AdvertiserMapper, BaseUserMapper, UserMappers, MongoRepository (+5 more)

### User Provider Wiring - "User Provider Wiring"
Cohesion: 0.07
Nodes (35): CREATE_NORMAL_USER_PORT, PASSWORD_HASHER_PORT, UPDATE_USER_EMAIL_PORT, CHECK_USER_EXISTS_REPO_TOKEN, CREATE_ADVERTISER_USE_CASE_TOKEN, CREATE_USER_USE_CASE_TOKEN, CREATE_USER_WITH_GOOGLE_AUTH_USE_CASE_TOKEN, GET_ALL_USERS_QUERY_IMPL_TOKEN (+27 more)

### Live Value Objects - "Live Value Objects"
Cohesion: 0.08
Nodes (17): IAdvertiserScheduledLiveOutput, IScheduledLives, LIVESTATUS, CANCELLED, ENDED, LIVE, SCHEDULED, VISIBILITY (+9 more)

### Authentication Providers - "Authentication Providers"
Cohesion: 0.11
Nodes (25): IVerifyOtpUseCase, ADMIN_SIGNIN_USE_CASE_TOKEN, AUTH_CACHED_USER_REPOSITORY_PORT_TOKEN, CONFIRM_SIGNUP_USE_CASE_TOKEN, GENERATE_OTP_USE_CASE_TOKEN, GENERATE_TOKEN_USE_CASE_TOKEN, MAIL_SERVICE_PORT_TOKEN, OTP_SERVICE_TOKEN (+17 more)

### Refresh Token Persistence - "Refresh Token Persistence"
Cohesion: 0.07
Nodes (11): RefreshTokenPort, AuthModule, RefreshToken, MonogodbRefreshTokenRepository, RefreshTokenDocument, RefreshTokenSchema, infraProviders, otpProviders (+3 more)

### Live Application Ports - "Live Application Ports"
Cohesion: 0.10
Nodes (11): IAdvertiserScheduledLivesInput, ICancelScheduledLiveInput, IMonthlyLivesInput, IMonthlyLivesOutput, IAdvertiserScheduledLivesUsecase, ICancelScheduledLiveUsecase, IMonthlyLivesUsecase, ILiveRepo (+3 more)

### User Roles and OAuth - "User Roles and OAuth"
Cohesion: 0.09
Nodes (11): IGetBaseUserOutput, ICreateUserWithGoogleAuthUseCase, CreateUserWithGoogleAuthUseCase, UserRole, ADMIN, ADVERTISER, USER, UserCheckAdapter (+3 more)

### Category Domain and Repository - "Category Domain and Repository"
Cohesion: 0.10
Nodes (4): Category, Slug, CategoryMapper, CategoryRepositoryImplMonogoDB

### Guards and Controllers - "Guards and Controllers"
Cohesion: 0.18
Nodes (7): AccessTokenGuard, ScopeGuard, ROUTES, SUCCESS_MESSAGE, ResponseMessage(), ActiveUserGuard, STORAGE_SERVICE_PORT_TOKEN

### Feature Module Providers - "Feature Module Providers"
Cohesion: 0.09
Nodes (19): AnalyticsModule, GET_AUCTION_ANALYTICS_USECASE_TOKEN, advertiserAnalyticsProvider, AuthSecurityModule, CategoryModule, ChannelModule, ADVERTISER_SCHEDULED_LIVE_USE_CASE_TOKEN, CANCEL_SCHEDULED_LIVE_USE_CASE_TOKEN (+11 more)

### User HTTP Controllers - "User HTTP Controllers"
Cohesion: 0.09
Nodes (6): Scopes(), UserChannelController, UserController, UpdateEmailDto, SocialLinksDto, RequestWithUserInterface

### Bootstrap and Exceptions - "Bootstrap and Exceptions"
Cohesion: 0.07
Nodes (7): AppModule, bootstrap(), AppError, UnauthorizedError, AppExceptionFilter, GlobalExceptionFilter, FileLogger

### Password Reset Guards - "Password Reset Guards"
Cohesion: 0.11
Nodes (6): BlacklistTokenPort, BLACKLIST_TOKEN_CACKE, TOKEN_SERVICE, RefreshTokenGuard, ResetPasswordTokenGuard, tokenProviders

### JWT Token Contracts - "JWT Token Contracts"
Cohesion: 0.14
Nodes (9): TokenServicePort, JwtTokenService, AccessTokenPayload, JwtMeta, RefreshTokenPayload, ResetPasswordPayload, VerifiedAccessTokenPayload, VerifiedRefreshTokenPayload (+1 more)

### Email Delivery - "Email Delivery"
Cohesion: 0.09
Nodes (9): IMailService, NodemailerService, ICheckUserExists, CreateAdvertiserProps, CreateAdvertiserWithGoogleAuthProps, Email, CheckUserExistsImplMongoRepository, SendOtpInterface (+1 more)

### Cloudinary Storage - "Cloudinary Storage"
Cohesion: 0.10
Nodes (8): CLOUDINARY_CLIENT, CloudinaryService, configureCloudinary(), getRequiredEnv(), IMAGE_FORMATS, ImageFormat, StoredCloudinaryAsset, MulterConfigService

### Signup Use Cases - "Signup Use Cases"
Cohesion: 0.15
Nodes (11): GenerateOtpInput, SignupAdvertiserInput, SignupNormalUserInput, GenerateOtpUsecaseOutPut, IPasswordHasher, IGenerateOtpUseCase, ISignupAdvertiserUseCase, ISignupNormalUserUseCase (+3 more)

### Scope Authorization - "Scope Authorization"
Cohesion: 0.08
Nodes (15): SCOPE, ADMIN_DELETE, ADMIN_READ, ADMIN_WRITE, ADVERTISER_DELETE, ADVERTISER_READ, ADVERTISER_WRITE, USER_DELETE (+7 more)

### Channel Image Updates - "Channel Image Updates"
Cohesion: 0.11
Nodes (7): UpdateChannelImagesInput, UpdateChannelImagesOutput, IUpdateChannelImageUsecase, UpdateChannelImageUsecase, ChannelController, UserResponseMapper, IStorageService

### OTP HTTP Endpoints - "OTP HTTP Endpoints"
Cohesion: 0.09
Nodes (8): IResendOtpUseCase, TOKEN_TYPE, ACCESS_TOKEN, REFRESH_TOKEN, RESET_PASSWORD_TOKEN, OtpController, GenerateOtpDto, OtpVerificationDto

### Category Queries - "Category Queries"
Cohesion: 0.14
Nodes (10): CreateCategoryInput, GetCategoriesInput, CategoriesOuput, CategoriesType, GetCategoriesOuput, Pagination, ICreateCategoryUasecase, IGetCategoriesUsecase (+2 more)

### Channel Status and Queries - "Channel Status and Queries"
Cohesion: 0.12
Nodes (8): GetChannelOutPut, GetBaseChannelOutPut, ChannelProps, CHANNEL_STATUS, ACTIVE, BLOCKED, PENDING, GetChannelsQueryArgsDto

### Advertiser Analytics - "Advertiser Analytics"
Cohesion: 0.12
Nodes (5): AdvertiserReponseMappers, IGetAuctionAnalyticsOutput, IGetAuctionAnalyticsUsecase, GetAuctionAnalyticsUsecase, AdvertiserAnalyticsController

### Authentication Logging - "Authentication Logging"
Cohesion: 0.19
Nodes (4): SigninInput, SigninUseCaseOutPut, IAdminSigninUseCase, AdminSigninUseCase

### Google OAuth Flow - "Google OAuth Flow"
Cohesion: 0.11
Nodes (7): GOOGLE_AUTH_USE_CASE_TOKEN, GoogleAuthGuard, GoogleStrategy, OAuthState, parseOAuthState(), AUTH_REDIRECT_MAP, DEFAULT_REDIRECT

### Analytics Persistence - "Analytics Persistence"
Cohesion: 0.10
Nodes (11): ChannelAnalytics, ChannelAnalyticsDocument, ChannelAnalyticsSchema, LiveAnalytics, LiveAnalyticsDocument, LiveAnalyticsSchema, UserGender, FEMALE (+3 more)

### Channel Creation Responses - "Channel Creation Responses"
Cohesion: 0.18
Nodes (6): ISignoutUseCase, SignoutUseCase, CreateChannelInput, ICreateChannelUseCase, CreateChannelUsecase, SucceessResType

### Live Mongo Persistence - "Live Mongo Persistence"
Cohesion: 0.15
Nodes (3): LiveMappers, LiveRepositoryMongooseImpl, LiveDocument

### Email Update Flow - "Email Update Flow"
Cohesion: 0.16
Nodes (6): UpdateUserEmailInput, SucceessOtpSend, IUpdateUserEmailUseCase, UpdateUserEmailUseCase, UpdateUserEmailMapper, UpdateUserEmailImplMonogoRepository

### Basic Profile Updates - "Basic Profile Updates"
Cohesion: 0.17
Nodes (7): UpdateUserBasicInput, IUpdateUserBasicRepo, IUpdateUserBasicUseCase, UpdateUserBasicUseCase, UpdateUserBasicMapper, UpdateUserBasicImplMonogoRepository, UserDocument

### Google Authentication Use Case - "Google Authentication Use Case"
Cohesion: 0.15
Nodes (6): GoogleAuthInPut, GoogleAuthUseCaseOutPut, IGoogleAuthUseCase, GoogleAuthUseCase, GoogleAuthController, RequestWithGoogle

### Category DTO Validation - "Category DTO Validation"
Cohesion: 0.13
Nodes (5): CATEGORY_STATUS, ACTIVE, BLOCKED, CreateCategoryDto, UpdateCategoryStatusDto

### Admin User Operations - "Admin User Operations"
Cohesion: 0.12
Nodes (4): IUpdateUserStatusUseCase, UpdateUserStatusUseCase, AdminController, UpdateUserStatusDto

### Category Application Ports - "Category Application Ports"
Cohesion: 0.19
Nodes (5): UpdateCategoryStatusInput, ICategoryRepo, IUpdateCategoryStatusUsecase, CreateCategoryUasecase, UpdateCategoryStatusUsecase

### Category Module Wiring - "Category Module Wiring"
Cohesion: 0.22
Nodes (9): CATEGORY_REPO_TOKEN, CREATE_CATEGORY_USE_CASE_TOKEN, GET_CATEGORIES_QUERY_TOKEN, GET_CATEGORIES_USE_CASE_TOKEN, UPDATE_CATEGORY_STATUS_USE_CASE_TOKEN, CategoryCheckerImpl, categoryProviders, ICategoryChecker (+1 more)

### Advertiser Live Queries - "Advertiser Live Queries"
Cohesion: 0.12
Nodes (9): AdvertiserScheduledLivesDto, SortBy, CATEGORY, CREATED_AT, TIME, TITLE, Order, ASC (+1 more)

### Live Scheduling DTOs - "Live Scheduling DTOs"
Cohesion: 0.12
Nodes (3): DayLivesQueryDto, MonthlyLivesQueryDto, ScheduleLiveDto

### User Verification Rules - "User Verification Rules"
Cohesion: 0.17
Nodes (4): AgeRules, UserVerificationRule, Gender, BadRequestError

### Admin Channel Queries - "Admin Channel Queries"
Cohesion: 0.20
Nodes (6): GetAllChannelsUseCaseInPut, GetAllChannelsUseCaseOutPut, IGetAllChannelsRepository, IGetAllChannelsUseCase, GetAllChannelsUseCase, GetAllChannelsRepositoryImpl

### Scheduled Live Mapping - "Scheduled Live Mapping"
Cohesion: 0.22
Nodes (6): IGetScheduledLivesInput, LiveResponseMappers, IGetScheduledLives, IGetScheduledLivesOutput, IGetScheduledLivesUsecase, GetScheduledLivesUsecase

### User Creation Contracts - "User Creation Contracts"
Cohesion: 0.17
Nodes (6): CreateAdvertiserUserInput, CreateNormalUserInput, IGoogleAuthInput, CreateUserOutPut, ICreateNormalUserUseCase, CreateNormalUserUseCase

### Scheduled Live Validation - "Scheduled Live Validation"
Cohesion: 0.12
Nodes (7): ALLOWED_STATUS, AllowedStatus, GetScheduledLivesDto, SortBy, CREATED_AT, TIME, TITLE

### Analytics Domain Models - "Analytics Domain Models"
Cohesion: 0.28
Nodes (3): AgeGroupMap, GenderMap, Sponsor

### Password Hashing - "Password Hashing"
Cohesion: 0.16
Nodes (3): BcryptPasswordHasherImpl, Password, BcryptPasswordHasherImpl

### Password Reset Endpoints - "Password Reset Endpoints"
Cohesion: 0.16
Nodes (3): ResetPasswordController, ResetPasswordDto, VerifyResetPasswordOtpDto

### Refresh Token Endpoint - "Refresh Token Endpoint"
Cohesion: 0.14
Nodes (3): IRefreshAccessTokenUseCase, RefreshAccessTokenUseCase, RefreshTokenController

### Live Scheduling Use Case - "Live Scheduling Use Case"
Cohesion: 0.19
Nodes (4): ScheduleLiveInput, IScheduleLiveUseCase, ILiveQueue, ScheduleLiveUseCase

### Category Mongo Queries - "Category Mongo Queries"
Cohesion: 0.16
Nodes (3): GetAllCategoriesRepository, CategoryDocument, CategorySchema

### Channel Browsing Use Case - "Channel Browsing Use Case"
Cohesion: 0.26
Nodes (4): GetChannelsInput, GetChannelsOutput, IGetChannelsUseCase, GetChannelsUsecase

### Channel Repository - "Channel Repository"
Cohesion: 0.18
Nodes (3): ChannelFilterParams, PaginatedChannelsResult, ChannelRepository

### Repository Use Cases - "Repository Use Cases"
Cohesion: 0.24
Nodes (4): ResetPasswordInput, ResetPasswordUseCaseOutPut, IResetPasswordUseCase, ResetPasswordUseCase

### OTP Service Contracts - "OTP Service Contracts"
Cohesion: 0.17
Nodes (4): IOtpService, GenerateOtpUseCase, ResendOtpUseCase, OtpGenerator

### Channel Persistence Mapping - "Channel Persistence Mapping"
Cohesion: 0.31
Nodes (4): ChannelMapper, IFilter, ChannelDocument, ChannelSchema

### Reset OTP Verification - "Reset OTP Verification"
Cohesion: 0.20
Nodes (3): VerifyResetPasswordOtpInput, IVerifyResetPasswordOtpUseCase, VerifyResetPasswordOtpUseCase

### Daily Live Queries - "Daily Live Queries"
Cohesion: 0.27
Nodes (4): IDayLivesInput, IDayLiveOutput, IDayLivesUsecase, DayLivesUsecase

### User List Use Case - "User List Use Case"
Cohesion: 0.32
Nodes (4): GetAllUsersInput, IGetAllUsersUseCase, GetAllUsersUseCase, normalizeGetUsersQuery()

### Signup Confirmation Contracts - "Signup Confirmation Contracts"
Cohesion: 0.20
Nodes (3): ConfirmRegistrationInput, IConfirmSignupUserUseCase, ISigninUseCase

### Admin User Query Repository - "Admin User Query Repository"
Cohesion: 0.27
Nodes (3): IUserQuery, GetAllUsersRepository, GetAllUsersDto

### Email OTP Verification - "Email OTP Verification"
Cohesion: 0.33
Nodes (4): IUpdateUserEmailRepo, IVerifyOtpEmailUpdateUseCase, VerifyOtpEmailUpdateUseCase, VerifyOtpInterface

### Social Link Updates - "Social Link Updates"
Cohesion: 0.25
Nodes (3): SocialLinksInput, IUpdateUserSocialLinksUseCase, UpdateUserSocialLinksUseCase

### Authorization Error Codes - "Authorization Error Codes"
Cohesion: 0.29
Nodes (5): ErrorCode, ACCESS_DENIED, CHANNEL_BLOCKED, USER_NOT_EXISTS, USER_SUSPENDED

### Avatar Update Flow - "Avatar Update Flow"
Cohesion: 0.47
Nodes (3): UpdateAvatarUrlType, IUpdateUserAvatarUlrUsecase, UpdateUserAvatarUlrUsecase

## Knowledge Gaps
- **60 isolated node(s):** `USER_READ`, `USER_WRITE`, `USER_DELETE`, `ADVERTISER_READ`, `ADVERTISER_WRITE` (+55 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 499 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `BadRequestError` connect `User Verification Rules` to `Authentication Use Cases`, `OTP and Shared Ports`, `User Domain Models`, `Channel Module Wiring`, `User Persistence`, `Live Application Ports`, `Category Domain and Repository`, `Bootstrap and Exceptions`, `Base User Domain`, `Email Delivery`, `Advertiser Analytics`, `Authentication Logging`, `Channel Creation Responses`, `Email Update Flow`, `Category Application Ports`, `User Creation Contracts`, `Password Hashing`, `User Creation Flow`, `Live Scheduling Use Case`, `Repository Use Cases`, `Daily Live Queries`, `Channel Activity Guard`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **What connects `USER_READ`, `USER_WRITE`, `USER_DELETE` to the rest of the system?**
  _60 weakly-connected nodes found - possible missing edges._
- **Should `Authentication Use Cases` be split into smaller, more focused modules?**
  _Cohesion score 0.083089905874716 - nodes in this community are weakly interconnected._
- **Why does `Channel` connect `Channel Domain Rules` to `Channel Creation Responses`, `Channel Module Wiring`, `Channel Persistence Mapping`, `Admin Channel Queries`, `Admin Channel Endpoints`, `Advertiser Analytics`, `Channel Image Updates`, `Channel Status and Queries`, `Channel Browsing Use Case`, `Channel Repository`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `OTP and Shared Ports` be split into smaller, more focused modules?**
  _Cohesion score 0.07203751065643649 - nodes in this community are weakly interconnected._
- **Why does `Live` connect `Live Entity Rules` to `Live Mongo Persistence`, `Daily Live Queries`, `Live Value Objects`, `Live Application Ports`, `Scheduled Live Mapping`, `Live Time Value Object`, `Live Scheduling Use Case`, `Advertiser Analytics`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `Live Queue and Redis` be split into smaller, more focused modules?**
  _Cohesion score 0.055191256830601096 - nodes in this community are weakly interconnected._