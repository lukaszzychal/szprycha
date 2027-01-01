import { describe, expect, it } from 'vitest';
import { formatPrice, formatTimeRange, mailtoHref, telHref } from '../src/lib/format';

describe('formatPrice', () => {
  it('formats whole złoty amounts', () => {
    expect(formatPrice(149)).toBe('149 zł');
  });

  it.each([0, -1, 10.5, Number.NaN])('rejects %s', (value) => {
    expect(() => formatPrice(value)).toThrow(RangeError);
  });
});

describe('formatTimeRange', () => {
  it('joins times with an en dash and no spaces', () => {
    expect(formatTimeRange('9:00', '17:00')).toBe('9:00\u201317:00');
  });

  it.each([
    ['9', '17:00'],
    ['9:00', '25:00'],
    ['9:00', '17:60'],
    ['17:00', '9:00'],
    ['9:00', '9:00'],
  ])('rejects %s to %s', (opens, closes) => {
    expect(() => formatTimeRange(opens, closes)).toThrow(RangeError);
  });
});

describe('telHref', () => {
  it('strips spaces from the display number', () => {
    expect(telHref('500 000 000')).toBe('tel:500000000');
  });

  it.each(['', '   ', 'abc', '500-000-000?x=1', '12'])('rejects "%s"', (value) => {
    expect(() => telHref(value)).toThrow(RangeError);
  });
});

describe('mailtoHref', () => {
  it('prefixes a valid address', () => {
    expect(mailtoHref('serwis@szprycha.example')).toBe('mailto:serwis@szprycha.example');
  });

  it.each(['', 'serwis', 'a@b', 'a b@c.example', 'a@c.example?subject=x', 'a@c.example,d@e.example'])(
    'rejects "%s"',
    (value) => {
      expect(() => mailtoHref(value)).toThrow(RangeError);
    },
  );
});
