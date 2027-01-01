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

  it('ships only the booking script, with no way to send or store data', () => {
    expect(page.querySelectorAll('script')).toHaveLength(1);
    const files = readdirSync(distDir, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.[cm]?js$/.test(file))
      .map((file) => readFileSync(join(distDir, file), 'utf8'));
    const code = [page.querySelector('script')?.textContent ?? '', ...files].join('\n');
    expect(code).toContain('rezerwacja');
    expect(code).not.toMatch(
      /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|\.cookie/,
    );
  });

  it('has a header without navigation and keeps the section anchors', () => {
    expect(page.querySelectorAll('header nav, header a')).toHaveLength(0);
    for (const id of ['cennik', 'kontakt', 'rezerwacja']) {
      expect(page.querySelector(`main #${id}`)).not.toBeNull();
    }
  });

  it('never breaks the turnaround time after the digit', () => {
    const content = page.querySelector('body')?.textContent ?? '';
    expect(content).toContain('2\u00a0dni robocze');
    expect(content).not.toMatch(/2 dni/);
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
      'Rezerwacja terminu',
    ]);
  });
});

describe('price list', () => {
  const rows = () =>
    page.querySelectorAll('#cennik tbody tr').map((row) => ({
      name: text(row.querySelector('th .tariff-row-lead')),
      price: text(row.querySelector('td')),
      // text() normalises the non-breaking space to a regular one.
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

  it('shows the invented address everywhere and says it is a sample', () => {
    const address = 'ul. Zmyślonej Szprychy 7, 81-000 Gdynia';
    expect(text(page.querySelector('#kontakt .address-summary'))).toContain(address);
    expect(text(page.querySelector('footer'))).toContain(address);
    expect(text(page.querySelector('.roman-item:nth-child(2)'))).toContain(
      'ul. Zmyślonej Szprychy 7',
    );
    expect(html).not.toContain('Przykładow');
  });

  it('points the main call to action at the booking section', () => {
    const cta = page.querySelector('a.poster-cta');
    expect(text(cta)).toContain('Umów przegląd');
    expect(cta?.getAttribute('href')).toBe('#rezerwacja');
  });

  it('offers phone and e-mail in the booking section and hides the form without JavaScript', () => {
    const fallback = '#rezerwacja [data-booking-fallback]';
    expect(page.querySelector(`${fallback} a[href="tel:500000000"]`)).not.toBeNull();
    expect(
      page.querySelector(`${fallback} a[href="mailto:serwis@szprycha.example"]`),
    ).not.toBeNull();
    expect(page.querySelector('[data-booking-form]')?.hasAttribute('hidden')).toBe(true);
    expect(page.querySelector('[data-booking-summary]')?.hasAttribute('hidden')).toBe(true);
  });

  it('takes services and prices for the form from the price list', () => {
    const choices = page
      .querySelectorAll('#rezerwacja .service-choice')
      .map((choice) => text(choice));
    const tariff = page
      .querySelectorAll('#cennik tbody tr')
      .map((row) => `${text(row.querySelector('th .tariff-row-lead'))} ${text(row.querySelector('td'))}`);
    expect(choices).toEqual(tariff);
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
      'Przynieś rower pod adres ul. Zmyślonej Szprychy 7 w Gdyni od poniedziałku do piątku, 9:00–17:00.',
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

describe('content security policy', () => {
  it('blocks everything except the scripts and styles of the page', () => {
    const policy = page
      .querySelector('meta[http-equiv="content-security-policy"]')
      ?.getAttribute('content');
    expect(policy).toContain("default-src 'none'");
    expect(policy).toContain("form-action 'none'");
    expect(policy).not.toContain('unsafe');
  });
});
