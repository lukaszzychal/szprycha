// @vitest-environment jsdom
// Behaviour of the booking form on the real built markup.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, beforeEach, describe, expect, inject, it, vi } from 'vitest';
import { initBooking } from '../src/scripts/booking';

// Friday, 8 January 2027, 12:30 local time.
const now = new Date(2027, 0, 8, 12, 30);
const distDir = inject('distDir');

let markup: string;

const $ = <T extends Element = HTMLElement>(selector: string): T => {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Not found: ${selector}`);
  return element;
};

const day = (key: string) => $<HTMLInputElement>(`input[name="day"][value="${key}"]`);
const time = (value: string) => $<HTMLInputElement>(`input[name="time"][value="${value}"]`);
const errorOf = (field: string) => $(`#booking-${field}-error`);
const submit = () => $<HTMLButtonElement>('.booking-submit').click();
const title = () => $('[data-month-title]').textContent;

const type = (id: string, value: string) => {
  const input = $<HTMLInputElement>(`#booking-${id}`);
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

const fill = () => {
  $<HTMLInputElement>('input[value="Przegląd pełny"]').click();
  day('2027-01-11').click();
  time('11:00').click();
  type('name', 'Przykładowe Imię');
  type('phone', '500 000 000');
};

beforeAll(() => {
  markup = readFileSync(join(distDir, 'index.html'), 'utf8');
});

beforeEach(() => {
  const parsed = new DOMParser().parseFromString(markup, 'text/html');
  parsed.querySelectorAll('script').forEach((script) => script.remove());
  document.body.innerHTML = parsed.body.innerHTML;
  initBooking(document, () => now);
});

describe('progressive enhancement', () => {
  it('swaps the phone and e-mail fallback for the form', () => {
    expect($('[data-booking-form]').hidden).toBe(false);
    expect($('[data-booking-fallback]').hidden).toBe(true);
    expect($('[data-booking-summary]').hidden).toBe(true);
  });
});

describe('calendar', () => {
  it('shows the current month with past days and weekends disabled', () => {
    expect(title()).toBe('styczeń 2027');
    expect(day('2027-01-07').disabled).toBe(true);
    expect(day('2027-01-08').disabled).toBe(false);
    expect(day('2027-01-09').disabled).toBe(true);
    expect(day('2027-01-11').disabled).toBe(false);
  });

  it('gives every day a full accessible name', () => {
    expect(day('2027-01-11').labels?.[0]?.textContent).toContain('poniedziałek, 11 stycznia 2027');
    expect(day('2027-01-09').labels?.[0]?.textContent).toContain('niedostępny');
  });

  it('moves at most two months ahead and never before the current month', () => {
    const prev = $('[data-prev]');
    const next = $('[data-next]');
    expect(prev.getAttribute('aria-disabled')).toBe('true');
    prev.click();
    expect(title()).toBe('styczeń 2027');
    next.click();
    next.click();
    next.click();
    expect(title()).toBe('marzec 2027');
    expect(next.getAttribute('aria-disabled')).toBe('true');
    prev.click();
    expect(title()).toBe('luty 2027');
  });

  it('keeps the chosen day while browsing months', () => {
    day('2027-01-11').click();
    $('[data-next]').click();
    expect($('[data-day-selection]').textContent).toContain('11 stycznia 2027');
    $('[data-prev]').click();
    expect(day('2027-01-11').checked).toBe(true);
  });
});

describe('hours', () => {
  it('are unavailable until a day is chosen', () => {
    expect(time('11:00').disabled).toBe(true);
  });

  it('shows busy hours of the chosen day and drops a choice that became busy', () => {
    day('2027-01-11').click();
    expect(time('10:00').disabled).toBe(true);
    expect(time('10:00').labels?.[0]?.textContent).toContain('zajęte');
    time('11:00').click();
    day('2027-01-13').click();
    expect(time('11:00').disabled).toBe(true);
    expect(time('11:00').checked).toBe(false);
  });

  it('marks the hours of today that already passed', () => {
    day('2027-01-08').click();
    expect(time('12:00').disabled).toBe(true);
    expect(time('12:00').labels?.[0]?.textContent).toContain('minęła');
    expect(time('13:00').disabled).toBe(false);
  });
});

describe('submission', () => {
  it('shows errors at the fields and focuses the first one', () => {
    submit();
    expect(errorOf('service').hidden).toBe(false);
    expect(errorOf('day').textContent).toBe('Wybierz dzień w kalendarzu.');
    expect(errorOf('time').hidden).toBe(false);
    expect(errorOf('name').hidden).toBe(false);
    expect(errorOf('contact').textContent).toBe('Podaj telefon albo e-mail.');
    expect($('#booking-phone').getAttribute('aria-invalid')).toBe('true');
    expect($('#booking-email').getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe($('input[name="service"]'));
  });

  it('clears an error once the field is corrected', () => {
    submit();
    type('name', 'Przykładowe Imię');
    expect(errorOf('name').hidden).toBe(true);
    expect($('#booking-name').getAttribute('aria-invalid')).toBe('false');
  });

  it('focuses the phone field when no contact is given', () => {
    fill();
    type('phone', '');
    submit();
    expect(document.activeElement).toBe($('#booking-phone'));
    expect($('[data-booking-summary]').hidden).toBe(true);
  });

  it('shows the summary and the demo notice without sending or storing anything', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const storageSpy = vi.spyOn(Storage.prototype, 'setItem');
    fill();
    type('note', '<b>Skrzypi hamulec</b>');
    submit();

    const summary = $('[data-booking-summary]');
    expect(summary.hidden).toBe(false);
    expect($('[data-booking-form]').hidden).toBe(true);
    expect(summary.textContent).toContain('Przegląd pełny, 279 zł');
    expect(summary.textContent).toContain('poniedziałek, 11 stycznia 2027');
    expect(summary.textContent).toContain('11:00');
    expect(summary.textContent).toContain('nic nie zostało wysłane ani zapisane');
    // Typed text stays text.
    expect(summary.querySelector('dd b')).toBeNull();
    expect(document.activeElement).toBe($('#booking-summary-title'));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
    expect(document.cookie).toBe('');
  });

  it('returns to the filled form', () => {
    fill();
    submit();
    $('[data-edit]').click();
    expect($('[data-booking-form]').hidden).toBe(false);
    expect($<HTMLInputElement>('#booking-name').value).toBe('Przykładowe Imię');
    expect(time('11:00').checked).toBe(true);
  });

  it('reports an hour that passed while the form was open', () => {
    let current = now;
    const parsed = new DOMParser().parseFromString(markup, 'text/html');
    document.body.innerHTML = parsed.body.innerHTML;
    initBooking(document, () => current);
    fill();
    day('2027-01-08').click();
    time('13:00').click();
    current = new Date(2027, 0, 8, 13, 5);
    submit();
    expect(errorOf('time').textContent).toBe('Ta godzina już minęła. Wybierz inną.');
    expect($('[data-booking-summary]').hidden).toBe(true);
  });
});
