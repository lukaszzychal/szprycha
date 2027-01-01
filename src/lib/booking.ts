// Pure validation of the sample booking form. Nothing here sends or stores data.
import { type BusyHours, dayStatus, isDayKey, slotStatus } from './calendar';
import { isEmail } from './format';

export const MAX_NAME_LENGTH = 60;
export const MAX_NOTE_LENGTH = 500;

export interface BookingInput {
  readonly service: string;
  readonly day: string;
  readonly time: string;
  readonly name: string;
  readonly phone: string;
  readonly email: string;
  readonly note: string;
}

export interface BookingRules {
  readonly services: readonly string[];
  readonly slots: readonly string[];
  readonly busy: BusyHours;
  readonly now: Date;
}

/** "contact" means that both the phone and the e-mail are empty. */
export type BookingField =
  | 'service'
  | 'day'
  | 'time'
  | 'name'
  | 'contact'
  | 'phone'
  | 'email'
  | 'note';

export type BookingErrors = Partial<Record<BookingField, string>>;

const isPhone = (value: string): boolean => {
  const digits = value.replace(/\D/g, '').length;
  return /^\+?[\d -]+$/.test(value) && digits >= 9 && digits <= 15;
};

function dayError(day: string, { now, slots, busy }: BookingRules): string | undefined {
  if (!day) return 'Wybierz dzień w kalendarzu.';
  if (!isDayKey(day) || dayStatus(day, now, slots, busy) !== 'available') {
    return 'Ten dzień jest niedostępny. Wybierz inny.';
  }
  return undefined;
}

function timeError(day: string, time: string, rules: BookingRules): string | undefined {
  if (!time) return 'Wybierz godzinę.';
  if (!rules.slots.includes(time)) return 'Wybierz godzinę z listy.';
  if (!isDayKey(day)) return undefined;
  const status = slotStatus(day, time, rules.now, rules.busy);
  if (status === 'busy') return 'Ta godzina jest zajęta. Wybierz inną.';
  if (status === 'past') return 'Ta godzina już minęła. Wybierz inną.';
  return undefined;
}

/** Keys are added in the order of the form fields. */
export function validateBooking(input: BookingInput, rules: BookingRules): BookingErrors {
  const errors: BookingErrors = {};
  const name = input.name.trim();
  const phone = input.phone.trim();
  const email = input.email.trim();

  if (!rules.services.includes(input.service)) errors.service = 'Wybierz usługę.';

  const day = dayError(input.day, rules);
  if (day) errors.day = day;

  const time = timeError(input.day, input.time, rules);
  if (time) errors.time = time;

  if (!name) errors.name = 'Wpisz imię.';
  else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `Imię może mieć najwyżej ${MAX_NAME_LENGTH} znaków.`;
  }

  if (!phone && !email) errors.contact = 'Podaj telefon albo e-mail.';
  if (phone && !isPhone(phone)) {
    errors.phone = 'Wpisz numer telefonu: od 9 do 15 cyfr, np. 500 000 000.';
  }
  if (email && !isEmail(email)) {
    errors.email = 'Wpisz pełny adres e-mail, np. imie@example.com.';
  }

  if (input.note.length > MAX_NOTE_LENGTH) {
    errors.note = `Opis może mieć najwyżej ${MAX_NOTE_LENGTH} znaków.`;
  }

  return errors;
}
