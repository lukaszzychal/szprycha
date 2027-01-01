import { describe, expect, it } from 'vitest';
import { busyHoursByWeekday, hours, services } from '../src/content/site';
import { type BookingInput, validateBooking } from '../src/lib/booking';
import { hourlySlots } from '../src/lib/calendar';

const rules = {
  services: services.map((service) => service.name),
  slots: hourlySlots(hours.opens, hours.closes),
  busy: busyHoursByWeekday,
  now: new Date(2027, 0, 8, 12, 30),
};

// Monday, 11 January 2027; 10:00 is busy on Mondays in the sample data.
const valid: BookingInput = {
  service: 'Przegląd pełny',
  day: '2027-01-11',
  time: '11:00',
  name: 'Przykładowe Imię',
  phone: '500 000 000',
  email: '',
  note: '',
};

const errors = (changes: Partial<BookingInput>) => validateBooking({ ...valid, ...changes }, rules);

describe('sample data', () => {
  it('marks only existing slots as busy', () => {
    for (const busy of Object.values(busyHoursByWeekday)) {
      for (const time of busy) expect(rules.slots).toContain(time);
    }
  });
});

describe('validateBooking', () => {
  it('accepts a complete request with a phone only or an e-mail only', () => {
    expect(errors({})).toEqual({});
    expect(errors({ phone: '', email: 'imie@example.com' })).toEqual({});
    expect(errors({ phone: '+48 500-000-000' })).toEqual({});
  });

  it('reports every missing required field', () => {
    const empty = { service: '', day: '', time: '', name: '  ', phone: ' ', email: '', note: '' };
    expect(Object.keys(validateBooking(empty, rules))).toEqual([
      'service',
      'day',
      'time',
      'name',
      'contact',
    ]);
  });

  it('asks for a phone or an e-mail when both are empty', () => {
    expect(errors({ phone: '', email: '  ' })).toEqual({ contact: 'Podaj telefon albo e-mail.' });
  });

  it.each(['12345678', 'abcdefghi', '500 000 000x', '1234567890123456'])(
    'rejects the phone "%s"',
    (phone) => {
      expect(Object.keys(errors({ phone }))).toEqual(['phone']);
    },
  );

  it.each(['imie', 'imie@', 'a b@example.com'])('rejects the e-mail "%s"', (email) => {
    expect(Object.keys(errors({ email }))).toEqual(['email']);
  });

  it('refuses a service that is not on the price list', () => {
    expect(errors({ service: 'Malowanie ramy' }).service).toBe('Wybierz usługę.');
  });

  it.each(['2027-01-09', '2027-01-07', '2027-04-01', '2027-02-30', 'jutro'])(
    'refuses the day "%s"',
    (day) => {
      expect(errors({ day }).day).toBe('Ten dzień jest niedostępny. Wybierz inny.');
    },
  );

  it('refuses a busy, past or unknown hour', () => {
    expect(errors({ time: '10:00' }).time).toBe('Ta godzina jest zajęta. Wybierz inną.');
    expect(errors({ day: '2027-01-08', time: '11:00' }).time).toBe(
      'Ta godzina już minęła. Wybierz inną.',
    );
    expect(errors({ time: '17:00' }).time).toBe('Wybierz godzinę z listy.');
  });

  it('limits the length of free text', () => {
    expect(Object.keys(errors({ name: 'a'.repeat(61) }))).toEqual(['name']);
    expect(Object.keys(errors({ note: 'a'.repeat(501) }))).toEqual(['note']);
    expect(errors({ name: 'a'.repeat(60), note: 'a'.repeat(500) })).toEqual({});
  });
});
