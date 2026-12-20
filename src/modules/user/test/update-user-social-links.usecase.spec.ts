import { describe, expect, it, jest } from '@jest/globals';
import { Advertiser, Email, User } from '../domain';
import { UserGender, UserSocialMediaType } from '../domain/enums';
import { UserRepositoryPort } from '../application/ports';
import { UpdateUserSocialLinksUseCase } from '../application/use-cases/update-user/update-user-social-links.usecase';

const BLANK = { instagram: '', x: '', facebook: '', youtube: '' };
const INSTAGRAM = 'https://instagram.com/Anna';

const newUser = () =>
  User.create({
    firstName: 'Anna',
    lastName: 'Joseph',
    email: Email.create('anna@example.com'),
    dob: new Date('2000-05-14'),
    gender: UserGender.FEMALE,
    isProfileCompleted: true,
  } as Parameters<typeof User.create>[0]);

const setup = (user: User | Advertiser) => {
  const save = jest.fn<(user: unknown) => Promise<void>>();
  save.mockResolvedValue();
  const repo = { findById: () => Promise.resolve(user), save };
  const usecase = new UpdateUserSocialLinksUseCase(
    repo as unknown as UserRepositoryPort,
  );
  return {
    save,
    update: (links: Partial<typeof BLANK>) =>
      usecase.execute({ id: 'user-1', ...BLANK, ...links }),
  };
};

const linksOf = (user: User) =>
  user.socialLinks.map((link) => [link.getType(), link.getUrl()]);

describe('UpdateUserSocialLinksUseCase', () => {
  it('adds a link', async () => {
    const user = newUser();
    const { update, save } = setup(user);

    await update({ instagram: INSTAGRAM });

    expect(linksOf(user)).toEqual([[UserSocialMediaType.INSTAGRAM, INSTAGRAM]]);
    expect(save).toHaveBeenCalledWith(user);
  });

  it('replaces a saved link', async () => {
    const user = newUser();
    user.updateSocialLink(UserSocialMediaType.INSTAGRAM, INSTAGRAM);

    await setup(user).update({ instagram: 'https://instagram.com/new' });

    expect(linksOf(user)).toEqual([
      [UserSocialMediaType.INSTAGRAM, 'https://instagram.com/new'],
    ]);
  });

  it('removes a blank link and keeps the others', async () => {
    const user = newUser();
    user.updateSocialLink(UserSocialMediaType.INSTAGRAM, INSTAGRAM);
    user.updateSocialLink(UserSocialMediaType.X, 'https://x.com/anna');

    await setup(user).update({ instagram: INSTAGRAM, x: '' });

    expect(linksOf(user)).toEqual([[UserSocialMediaType.INSTAGRAM, INSTAGRAM]]);
  });

  it('does nothing for links that were never saved', async () => {
    const user = newUser();
    await expect(setup(user).update({})).resolves.toMatchObject({
      status: 'success',
    });
    expect(linksOf(user)).toEqual([]);
  });

  it('saves nothing when one link is not valid', async () => {
    const { update, save } = setup(newUser());
    await expect(
      update({ instagram: INSTAGRAM, x: 'https://evil.com/anna' }),
    ).rejects.toThrow('Invalid url for X');
    expect(save).not.toHaveBeenCalled();
  });

  it('accepts blank links from an advertiser, who has none', async () => {
    const advertiser = Advertiser.create({
      firstName: 'Ad',
      lastName: 'Co',
      email: Email.create('ads@example.com'),
      isProfileCompleted: true,
    } as Parameters<typeof Advertiser.create>[0]);

    await expect(setup(advertiser).update({})).resolves.toMatchObject({
      status: 'success',
    });
  });
});
