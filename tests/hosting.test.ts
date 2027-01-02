import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, inject, it } from 'vitest';

const distDir = inject('distDir');
const read = (file: string): string => readFileSync(join(distDir, file), 'utf8');

describe('hosting files', () => {
  it('keeps the demo out of search engines', () => {
    expect(read('robots.txt')).toMatch(/Disallow: \/\s*$/m);
    expect(read('index.html')).toContain('<meta name="robots" content="noindex">');
    expect(read('_headers')).toContain('X-Robots-Tag: noindex');
  });

  it('sends the security headers on every path', () => {
    const headers = read('_headers');
    for (const header of [
      'Strict-Transport-Security',
      'X-Content-Type-Options: nosniff',
      "frame-ancestors 'none'",
      'Referrer-Policy',
      'Permissions-Policy',
    ]) {
      expect(headers).toContain(header);
    }
  });

  it('has a not-found page that links home', () => {
    expect(existsSync(join(distDir, '404.html'))).toBe(true);
    expect(read('404.html')).toContain('href="/"');
  });
});
