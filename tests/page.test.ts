import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, type HTMLElement } from 'node-html-parser';
import { beforeAll, describe, expect, inject, it } from 'vitest';

const distDir = inject('distDir');
const TIME_RANGE = '9:00\u201317:00';
const DAYS_SHORT = 'Pon\u2013Pt';

let html: string;
let page: HTMLElement;

const text = (element: HTMLElement | null): string =>
  (element?.textContent ?? '').replace(/\s+/g, ' ').trim();

beforeAll(() => {
  html = readFileSync(join(distDir, 'index.html'), 'utf8');
  page = parse(html);
});

describe('document', () => {
  it('declares Polish language, title and description', () => {
    expect(page.querySelector('html')?.getAttribute('lang')).toBe('pl');
    expect(text(page.querySelector('title'))).toBe(
      'Szprycha — naprawa rowerów miejskich i cargo w Gdyni (projekt demonstracyjny)',
    );
    expect(page.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'Fikcyjny serwis rowerowy Szprycha w Gdyni — projekt demonstracyjny. Naprawa rowerów miejskich i cargo, cennik przeglądów i napraw, kontakt.',
    );
  });

  it('ships no JavaScript', () => {
    expect(page.querySelectorAll('script')).toHaveLength(0);
    const files = readdirSync(distDir, { recursive: true, encoding: 'utf8' });
    expect(files.filter((file) => /\.[cm]?js$/.test(file))).toEqual([]);
  });

  it('loads no external resources', () => {
    expect(html).not.toMatch(/https?:\/\/(?!www\.w3\.org)|@import|url\(/);
  });

  it('keeps the skip link first and pointing at main', () => {
    expect(page.querySelector('body a')?.getAttribute('href')).toBe('#main-content');
    expect(page.querySelector('main#main-content')).not.toBeNull();
  });

  it('keeps the reading order of sections', () => {
    const order = page
      .querySelectorAll('main h1, main h2')
      .map((heading) => text(heading));
    expect(order).toEqual([
      'Naprawa rowerów miejskich i cargo',
      'Cennik',
      'Jak oddać rower',
      'Kontakt i umówienie przeglądu',
    ]);
  });
});

describe('price list', () => {
  const rows = () =>
    page.querySelectorAll('#cennik tbody tr').map((row) => ({
      name: text(row.querySelector('th .tariff-row-lead')),
      price: text(row.querySelector('td')),
      hasTurnaround: text(row).includes('2 dni robocze'),
    }));

  it('lists four services with prices and turnaround only for inspections', () => {
    expect(rows()).toEqual([
      { name: 'Przegląd podstawowy', price: '149 zł', hasTurnaround: true },
      { name: 'Przegląd pełny', price: '279 zł', hasTurnaround: true },
      { name: 'Centrowanie koła', price: '60 zł', hasTurnaround: false },
      { name: 'Wymiana dętki', price: '35 zł', hasTurnaround: false },
    ]);
  });
});

describe('contact', () => {
  it('links the phone number and e-mail address', () => {
    const phone = page.querySelector('#kontakt a[href="tel:500000000"]');
    const email = page.querySelector('#kontakt a[href="mailto:serwis@szprycha.example"]');
    expect(text(phone)).toContain('500 000 000');
    expect(text(email)).toContain('serwis@szprycha.example');
  });

  it('shows the sample address', () => {
    expect(text(page.querySelector('#kontakt .address-summary'))).toContain(
      'ul. Przykładowa 7, Gdynia',
    );
  });

  it('points the main call to action at the contact section', () => {
    const cta = page.querySelector('.poster-cta');
    expect(text(cta)).toContain('Umów przegląd');
    expect(cta?.getAttribute('href')).toBe('#kontakt');
    expect(page.querySelector('#kontakt')).not.toBeNull();
  });

  it('states that the project is a demonstration', () => {
    const footer = text(page.querySelector('footer'));
    expect(footer).toContain('Projekt demonstracyjny:');
    expect(footer).toContain('jest fikcyjny');
    expect(footer).toContain('są przykładowe');
  });
});

describe('opening hours', () => {
  it.each([
    ['header', '.masthead-hours', 'Gdynia · Pon–Pt 9:00–17:00'],
    [
      'handoff step II',
      '.roman-item:nth-child(2) .roman-text',
      'Przynieś rower na ul. Przykładową 7 w Gdyni od poniedziałku do piątku, 9:00–17:00.',
    ],
    ['contact block', '#kontakt .address-summary p:nth-child(2)', 'Poniedziałek–piątek, 9:00–17:00'],
  ])('shows them in the %s with an unbreakable time range', (_place, selector, expected) => {
    const element = page.querySelector(selector);
    expect(text(element)).toBe(expected);
    expect(element?.querySelectorAll('.nowrap').map(text)).toContain(TIME_RANGE);
  });

  it('keeps the short weekday range unbreakable in the header', () => {
    expect(page.querySelectorAll('.masthead-hours .nowrap').map(text)).toContain(DAYS_SHORT);
  });

  it('never leaves a time range or short weekday range outside a nowrap wrapper', () => {
    const body = parse(page.querySelector('body')?.innerHTML ?? '');
    body.querySelectorAll('.nowrap').forEach((element) => element.remove());
    expect(body.textContent).not.toContain(TIME_RANGE);
    expect(body.textContent).not.toContain(DAYS_SHORT);
  });

  it('styles the wrapper so it cannot break', () => {
    expect(html).toMatch(/\.nowrap\s*\{[^}]*white-space:\s*nowrap/);
  });
});
