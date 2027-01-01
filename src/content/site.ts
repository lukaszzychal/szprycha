// Single source of the product facts (DESIGN.md §1). All contact data is sample data.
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
  street: 'ul. Przykładowa 7',
  city: 'Gdynia',
  phone: '500 000 000',
  email: 'serwis@szprycha.example',
};

export const hours = {
  daysShort: 'Pon\u2013Pt',
  daysLong: 'Poniedziałek\u2013piątek',
  timeRange: formatTimeRange('9:00', '17:00'),
};

export const inspectionTurnaround = '2 dni robocze';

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
    // Inflected form of contact.street and contact.city; keep them in sync.
    text: 'Przynieś rower na ul. Przykładową 7 w Gdyni od poniedziałku do piątku,',
    timeRange: hours.timeRange,
  },
  {
    numeral: 'III.',
    text: `Odbierz gotowy rower w warsztacie; przegląd zajmuje ${inspectionTurnaround}.`,
  },
];

export const demoNotice = {
  label: 'Projekt demonstracyjny:',
  text: `serwis rowerowy „Szprycha” w Gdyni jest fikcyjny, a prezentowany adres (${contact.street}) oraz dane kontaktowe (${contact.phone}, ${contact.email}) są przykładowe.`,
};
