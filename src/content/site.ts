// Single source of the product facts (DESIGN.md §1). All contact data is sample data.
import type { BusyHours } from '../lib/calendar';
import { formatTimeRange } from '../lib/format';

export interface Service {
  readonly name: string;
  readonly pricePln: number;
  /** Only inspections have a known turnaround time. */
  readonly isInspection: boolean;
}

export interface HandoffStep {
  readonly numeral: string;
  readonly text: string;
  /** Rendered after the text as an unbreakable group, followed by a full stop. */
  readonly timeRange?: string;
}

export const meta = {
  title: 'Szprycha — naprawa rowerów miejskich i cargo w Gdyni (projekt demonstracyjny)',
  description:
    'Fikcyjny serwis rowerowy Szprycha w Gdyni — projekt demonstracyjny. Naprawa rowerów miejskich i cargo, cennik przeglądów i napraw, kontakt.',
};

export const contact = {
  // Invented on purpose. \u00a0 keeps the house number with the street name.
  street: 'ul. Zmyślonej Szprychy\u00a07',
  postcode: '81-000',
  city: 'Gdynia',
  phone: '500 000 000',
  email: 'serwis@szprycha.example',
};

export const postalAddress = `${contact.street}, ${contact.postcode}\u00a0${contact.city}`;

const opens = '9:00';
const closes = '17:00';

export const hours = {
  daysShort: 'Pon\u2013Pt',
  daysLong: 'Poniedziałek\u2013piątek',
  opens,
  closes,
  timeRange: formatTimeRange(opens, closes),
};

/** Sample, fixed busy start times of the demo calendar, per weekday (0 = Monday). */
export const busyHoursByWeekday: BusyHours = {
  0: ['10:00', '14:00'],
  1: ['9:00', '13:00'],
  2: ['11:00', '15:00'],
  3: ['12:00', '16:00'],
  4: ['9:00', '10:00', '15:00'],
};

// \u00a0 prevents a line break after the digit.
export const inspectionTurnaround = '2\u00a0dni robocze';

export const services: readonly Service[] = [
  { name: 'Przegląd podstawowy', pricePln: 149, isInspection: true },
  { name: 'Przegląd pełny', pricePln: 279, isInspection: true },
  { name: 'Centrowanie koła', pricePln: 60, isInspection: false },
  { name: 'Wymiana dętki', pricePln: 35, isInspection: false },
];

export const handoffSteps: readonly HandoffStep[] = [
  { numeral: 'I.', text: 'Zadzwoń lub napisz wiadomość, aby ustalić dzień oddania roweru.' },
  {
    numeral: 'II.',
    // "pod adres" keeps the street in the nominative, so it is not spelled out twice.
    text: `Przynieś rower pod adres ${contact.street} w Gdyni od poniedziałku do piątku,`,
    timeRange: hours.timeRange,
  },
  {
    numeral: 'III.',
    text: `Odbierz gotowy rower w warsztacie; przegląd zajmuje ${inspectionTurnaround}.`,
  },
];

export const demoNotice = {
  label: 'Projekt demonstracyjny:',
  text: `serwis rowerowy „Szprycha” w Gdyni jest fikcyjny, a prezentowany adres (${postalAddress}) oraz dane kontaktowe (${contact.phone}, ${contact.email}) są przykładowe.`,
};
