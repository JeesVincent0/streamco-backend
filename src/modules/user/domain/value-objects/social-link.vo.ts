import { UserSocialMediaType } from '@/modules/user/domain/enums';
import { BadRequestError } from '@/shared/errors';

/** Subdomains, such as `www.` and `m.`, are allowed too. */
const ALLOWED_DOMAINS: Record<UserSocialMediaType, string[]> = {
  [UserSocialMediaType.INSTAGRAM]: ['instagram.com'],
  [UserSocialMediaType.X]: ['x.com', 'twitter.com'],
  [UserSocialMediaType.FACEBOOK]: ['facebook.com'],
  [UserSocialMediaType.YOUTUBE]: ['youtube.com', 'youtu.be'],
};

export class SocialLink {
  private constructor(
    private readonly _type: UserSocialMediaType,
    private readonly _url: string,
  ) {}

  static create(type: UserSocialMediaType, url: string): SocialLink {
    const parsed = SocialLink.parse(url);

    if (!parsed || !SocialLink.isAllowedHost(type, parsed.hostname)) {
      throw new BadRequestError(`Invalid url for ${type}`);
    }

    // `href` has a lowercase host but keeps the case of the path.
    return new SocialLink(type, parsed.href);
  }

  /** Loads a saved link as it is, also one saved under older rules. */
  static restore(type: UserSocialMediaType, url: string): SocialLink {
    return new SocialLink(type, url);
  }

  getType(): UserSocialMediaType {
    return this._type;
  }

  getUrl(): string {
    return this._url;
  }

  private static parse(url: string): URL | null {
    try {
      const parsed = new URL(url.trim());
      return parsed.protocol === 'https:' ? parsed : null;
    } catch {
      return null;
    }
  }

  private static isAllowedHost(type: UserSocialMediaType, host: string) {
    return ALLOWED_DOMAINS[type].some(
      (domain) => host === domain || host.endsWith(`.${domain}`),
    );
  }
}
