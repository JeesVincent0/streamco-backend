import { UserRole } from '@/modules/user/domain';

export const AUTH_REDIRECT_MAP: Partial<Record<UserRole, string>> = {
  [UserRole.USER]: '/home',
  [UserRole.ADVERTISER]: '/advertiser',
};

export const DEFAULT_REDIRECT = '/';

/** Where a failed Google login ends, on the frontend. */
export const GOOGLE_LOGIN_FAILED_PATH = '/login?error=google_login_failed';
