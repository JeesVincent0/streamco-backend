import { describe, expect, it } from '@jest/globals';
import { SocialLink } from '../domain/value-objects';
import { UserSocialMediaType as Type } from '../domain/enums';

describe('SocialLink', () => {
  it('trims and keeps the case of the path', () => {
    const link = SocialLink.create(
      Type.YOUTUBE,
      '  https://WWW.YouTube.com/channel/UCabcDEF123  ',
    );
    expect(link.getUrl()).toBe('https://www.youtube.com/channel/UCabcDEF123');
  });

  it.each([
    [Type.INSTAGRAM, 'https://instagram.com/anna'],
    [Type.X, 'https://x.com/anna'],
    [Type.X, 'https://twitter.com/anna'],
    [Type.FACEBOOK, 'https://m.facebook.com/anna'],
    [Type.YOUTUBE, 'https://youtu.be/dQw4w9WgXcQ'],
  ])('accepts %s %s', (type, url) => {
    expect(SocialLink.create(type, url).getUrl()).toBe(url);
  });

  it.each([
    ['plain http', 'http://instagram.com/anna'],
    ['another scheme', 'httpsx://instagram.com/anna'],
    ['not a URL', 'https'],
    ['another site', 'https://x.com/anna'],
    ['a lookalike suffix', 'https://instagram.com.evil.com/anna'],
    ['a lookalike prefix', 'https://evilinstagram.com/anna'],
    ['the host in the user part', 'https://instagram.com@evil.com/anna'],
    ['the host in the query', 'https://evil.com/?u=instagram.com'],
  ])('rejects %s', (_name, url) => {
    expect(() => SocialLink.create(Type.INSTAGRAM, url)).toThrow(
      'Invalid url for INSTAGRAM',
    );
  });

  it('still loads a link saved under the old rules', () => {
    const url = 'https://old-site.example/anna';
    expect(SocialLink.restore(Type.INSTAGRAM, url).getUrl()).toBe(url);
  });
});
