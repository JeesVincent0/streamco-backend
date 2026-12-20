import { SucceessResType } from '@/shared/types/success-res.type';
import { SocialLinksInput } from '../../inputs/update-user';
import { UserRepositoryPort } from '../../ports';
import { BadRequestError } from '@/shared/errors';
import { ERROR_MESSAGES } from '@/shared/constants/error-messages';
import { User, UserSocialMediaType } from '@/modules/user/domain';
import { IUpdateUserSocialLinksUseCase } from '../../ports/update-user/update-user-social-link.usecase.port';

export class UpdateUserSocialLinksUseCase implements IUpdateUserSocialLinksUseCase {
  constructor(private readonly _userRepo: UserRepositoryPort) {}
  async execute(input: SocialLinksInput): Promise<SucceessResType> {
    // get the user from the DB
    const user = (await this._userRepo.findById(input.id)) as User;
    if (!user) {
      throw new BadRequestError(ERROR_MESSAGES.USER_NOT_FOUND);
    }

    this.applyLink(user, UserSocialMediaType.INSTAGRAM, input.instagram);
    this.applyLink(user, UserSocialMediaType.X, input.x);
    this.applyLink(user, UserSocialMediaType.FACEBOOK, input.facebook);
    this.applyLink(user, UserSocialMediaType.YOUTUBE, input.youtube);

    await this._userRepo.save(user);
    return {
      status: 'success',
      message: 'User social links updated',
    };
  }

  /** A blank value removes the link. Removing a link never saved is fine. */
  private applyLink(user: User, type: UserSocialMediaType, url: string): void {
    if (url.trim() !== '') {
      user.updateSocialLink(type, url);
      return;
    }

    // Advertisers also reach this use case, and they have no social links.
    const isSaved = user.socialLinks?.some((link) => link.getType() === type);
    if (isSaved) user.removeSocialLink(type);
  }
}
