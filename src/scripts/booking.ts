// DOM glue of the demo booking form. Rules live in ../lib; nothing is sent or stored.
import { busyHoursByWeekday, hours, services } from '../content/site';
import { type BookingErrors, type BookingInput, validateBooking } from '../lib/booking';
import {
  addMonths,
  dayStatus,
  formatDayLong,
  formatMonthTitle,
  hourlySlots,
  MAX_MONTHS_AHEAD,
  type Month,
  monthDistance,
  monthOf,
  monthWeeks,
  slotStatus,
  toDayKey,
} from '../lib/calendar';
import { formatPrice } from '../lib/format';

const slots = hourlySlots(hours.opens, hours.closes);

const slotStateText = { free: '', busy: 'zajęte', past: 'minęła' };

export function initBooking(doc: Document, clock: () => Date = () => new Date()): void {
  const find = <T extends Element = HTMLElement>(selector: string): T => {
    const element = doc.querySelector<T>(`#rezerwacja ${selector}`);
    if (!element) throw new Error(`Missing booking element: ${selector}`);
    return element;
  };

  const form = find<HTMLFormElement>('[data-booking-form]');
  const summary = find('[data-booking-summary]');
  const days = find('[data-days]');
  const monthTitle = find('[data-month-title]');
  const daySelection = find('[data-day-selection]');
  const prev = find<HTMLButtonElement>('[data-prev]');
  const next = find<HTMLButtonElement>('[data-next]');
  const timeInputs = [...form.querySelectorAll<HTMLInputElement>('input[name="time"]')];

  let selectedDay = '';
  let visibleMonth: Month = monthOf(toDayKey(clock()));
  let submitted = false;

  const createDay = (day: string, now: Date): HTMLElement => {
    const available = dayStatus(day, now, slots, busyHoursByWeekday) === 'available';

    const input = doc.createElement('input');
    input.type = 'radio';
    input.name = 'day';
    input.value = day;
    input.required = true;
    input.disabled = !available;
    input.checked = day === selectedDay;
    input.setAttribute('aria-describedby', 'booking-day-error');

    const face = doc.createElement('span');
    face.className = 'day-face';
    face.setAttribute('aria-hidden', 'true');
    face.textContent = String(Number(day.slice(8)));

    const name = doc.createElement('span');
    name.className = 'visually-hidden';
    name.textContent = `${formatDayLong(day)}${available ? '' : ', niedostępny'}`;

    const label = doc.createElement('label');
    label.className = 'day';
    label.append(input, face, name);
    return label;
  };

  const renderCalendar = (): void => {
    const now = clock();
    const today = toDayKey(now);
    const first = monthOf(today);
    // The page may stay open past the end of a month.
    const offset = Math.min(Math.max(monthDistance(first, visibleMonth), 0), MAX_MONTHS_AHEAD);
    visibleMonth = addMonths(first, offset);

    if (selectedDay && dayStatus(selectedDay, now, slots, busyHoursByWeekday) !== 'available') {
      selectedDay = '';
    }

    monthTitle.textContent = formatMonthTitle(visibleMonth);
    // aria-disabled keeps the focus on the button when the limit is reached.
    prev.setAttribute('aria-disabled', String(offset === 0));
    next.setAttribute('aria-disabled', String(offset === MAX_MONTHS_AHEAD));
    daySelection.textContent = selectedDay
      ? `Wybrany dzień: ${formatDayLong(selectedDay)}.`
      : 'Nie wybrano dnia.';

    days.replaceChildren(
      ...monthWeeks(visibleMonth).map((week) => {
        const row = doc.createElement('tr');
        row.append(
          ...week.map((day) => {
            const cell = doc.createElement('td');
            if (day) {
              if (day === today) cell.className = 'today';
              cell.append(createDay(day, now));
            }
            return cell;
          }),
        );
        return row;
      }),
    );
  };

  const renderSlots = (): void => {
    const now = clock();
    for (const input of timeInputs) {
      const status = selectedDay
        ? slotStatus(selectedDay, input.value, now, busyHoursByWeekday)
        : undefined;
      input.disabled = status !== 'free';
      if (input.disabled) input.checked = false;
      const state = input.parentElement?.querySelector('[data-slot-state]');
      if (state) state.textContent = status ? slotStateText[status] : '';
    }
  };

  const readInput = (): BookingInput => {
    const data = new FormData(form);
    const value = (name: string): string => String(data.get(name) ?? '');
    return {
      service: value('service'),
      day: selectedDay,
      // Read from the property: FormData drops a checked radio once it gets disabled.
      time: timeInputs.find((input) => input.checked)?.value ?? '',
      name: value('name'),
      phone: value('phone'),
      email: value('email'),
      note: value('note'),
    };
  };

  const validate = (input: BookingInput): BookingErrors =>
    validateBooking(input, {
      services: services.map((service) => service.name),
      slots,
      busy: busyHoursByWeekday,
      now: clock(),
    });

  const showErrors = (errors: BookingErrors): void => {
    const fields = ['service', 'day', 'time', 'name', 'contact', 'phone', 'email', 'note'] as const;
    for (const field of fields) {
      const message = find(`#booking-${field}-error`);
      message.textContent = errors[field] ?? '';
      message.hidden = !errors[field];
    }
    for (const field of ['name', 'phone', 'email', 'note'] as const) {
      const invalid = errors[field] || (errors.contact && (field === 'phone' || field === 'email'));
      find(`#booking-${field}`).setAttribute('aria-invalid', String(Boolean(invalid)));
    }
  };

  const focusFirstError = (errors: BookingErrors): void => {
    const [field] = Object.keys(errors) as (keyof BookingErrors)[];
    if (!field) return;
    const radios = (name: string): HTMLInputElement | null =>
      form.querySelector(`input[name="${name}"]:checked:enabled`) ??
      form.querySelector(`input[name="${name}"]:enabled`);
    let target: HTMLElement | null = null;
    if (field === 'service') target = radios('service');
    else if (field === 'day') target = radios('day') ?? next;
    else if (field === 'time') target = radios('time') ?? radios('day') ?? next;
    else target = find<HTMLElement>(`#booking-${field === 'contact' ? 'phone' : field}`);
    target?.focus();
  };

  const showSummary = (input: BookingInput): void => {
    const service = services.find((item) => item.name === input.service);
    if (!service) return;
    const rows: [string, string][] = [
      ['Usługa', `${service.name}, ${formatPrice(service.pricePln)}`],
      ['Termin', `${formatDayLong(input.day)}, godz.\u00a0${input.time}`],
      ['Imię', input.name.trim()],
      ['Telefon', input.phone.trim()],
      ['E-mail', input.email.trim()],
      ['Opis', input.note.trim()],
    ];
    find('[data-summary]').replaceChildren(
      ...rows
        .filter(([, value]) => value)
        .map(([term, value]) => {
          const row = doc.createElement('div');
          const dt = doc.createElement('dt');
          const dd = doc.createElement('dd');
          dt.textContent = term;
          dd.textContent = value;
          row.append(dt, dd);
          return row;
        }),
    );
    form.hidden = true;
    summary.hidden = false;
    find('#booking-summary-title').focus();
  };

  const showMonth = (step: number, button: HTMLButtonElement): void => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    visibleMonth = addMonths(visibleMonth, step);
    renderCalendar();
  };

  prev.addEventListener('click', () => showMonth(-1, prev));
  next.addEventListener('click', () => showMonth(1, next));

  form.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.name === 'day') {
      selectedDay = target.value;
      daySelection.textContent = `Wybrany dzień: ${formatDayLong(selectedDay)}.`;
      renderSlots();
    }
    if (submitted) showErrors(validate(readInput()));
  });

  form.addEventListener('input', () => {
    if (submitted) showErrors(validate(readInput()));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitted = true;
    // Read first: time may have passed since the choice, and the error should say so.
    const input = readInput();
    const errors = validate(input);
    renderCalendar();
    renderSlots();
    showErrors(errors);
    if (Object.keys(errors).length > 0) focusFirstError(errors);
    else showSummary(input);
  });

  find('[data-edit]').addEventListener('click', () => {
    summary.hidden = true;
    form.hidden = false;
    form.querySelector<HTMLInputElement>('input[name="service"]:checked')?.focus();
  });

  renderCalendar();
  renderSlots();
  form.hidden = false;
  find('[data-booking-fallback]').hidden = true;
}
