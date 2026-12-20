import { describe, expect, it } from '@jest/globals';
import { escapeRegex } from '../infrastructure/database/mongo/escape-regex';

describe('escapeRegex', () => {
  it.each(['(', '[a-z', 'a+b*c?', '^$.|{}\\', '(a+)+$'])(
    'matches %s only as plain text',
    (text) => {
      const regex = new RegExp(`^${escapeRegex(text)}$`, 'i');
      expect(regex.test(text)).toBe(true);
      expect(regex.test('aaaa')).toBe(false);
    },
  );

  it('leaves normal text alone', () => {
    expect(escapeRegex('Jees live 24-7')).toBe('Jees live 24-7');
  });
});
