// Pure calendar rules of the sample booking form. Days are "YYYY-MM-DD" keys in the visitor's
// local time; all date arithmetic runs in UTC, so daylight saving time cannot shift a day.
import { toMinutes } from './format';

export interface Month {
  readonly year: number;
  /** 1–12 */
  readonly month: number;
}

/** Busy start times per weekday, 0 = Monday. */
export type BusyHours = Readonly<Record<number, readonly string[]>>;

export type SlotStatus = 'free' | 'busy' | 'past';
export type DayStatus = 'available' | 'past' | 'weekend' | 'full' | 'outOfRange';

export const MAX_MONTHS_AHEAD = 2;

const pad = (value: number): string => String(value).padStart(2, '0');

const dayKey = (year: number, month: number, day: number): string =>
  `${year}-${pad(month)}-${pad(day)}`;

const toUtcDate = (day: string): Date => new Date(`${day}T00:00:00Z`);

export function isDayKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = toUtcDate(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function toDayKey(date: Date): string {
  return dayKey(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

export function monthOf(day: string): Month {
  return { year: Number(day.slice(0, 4)), month: Number(day.slice(5, 7)) };
}

export function addMonths({ year, month }: Month, count: number): Month {
  const index = year * 12 + (month - 1) + count;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

export function monthDistance(from: Month, to: Month): number {
  return (to.year - from.year) * 12 + (to.month - from.month);
}

/** 0 = Monday, 6 = Sunday. */
export function weekdayIndex(day: string): number {
  return (toUtcDate(day).getUTCDay() + 6) % 7;
}

/** Weeks of a month, Monday first; cells outside the month are null. */
export function monthWeeks({ year, month }: Month): (string | null)[][] {
  const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (string | null)[] = Array<null>(weekdayIndex(dayKey(year, month, 1))).fill(null);
  for (let day = 1; day <= length; day += 1) cells.push(dayKey(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: (string | null)[][] = [];
  for (let start = 0; start < cells.length; start += 7) weeks.push(cells.slice(start, start + 7));
  return weeks;
}

/** Full-hour start times; the last one begins an hour before closing. */
export function hourlySlots(opens: string, closes: string): string[] {
  const slots: string[] = [];
  for (let minutes = toMinutes(opens); minutes + 60 <= toMinutes(closes); minutes += 60) {
    slots.push(`${Math.floor(minutes / 60)}:${pad(minutes % 60)}`);
  }
  return slots;
}

export function slotStatus(day: string, time: string, now: Date, busy: BusyHours): SlotStatus {
  const today = toDayKey(now);
  const elapsed = now.getHours() * 60 + now.getMinutes();
  if (day < today || (day === today && toMinutes(time) <= elapsed)) return 'past';
  return busy[weekdayIndex(day)]?.includes(time) ? 'busy' : 'free';
}

export function dayStatus(
  day: string,
  now: Date,
  slots: readonly string[],
  busy: BusyHours,
): DayStatus {
  const today = toDayKey(now);
  if (day < today) return 'past';
  if (weekdayIndex(day) > 4) return 'weekend';
  if (monthDistance(monthOf(today), monthOf(day)) > MAX_MONTHS_AHEAD) return 'outOfRange';
  if (!slots.some((time) => slotStatus(day, time, now, busy) === 'free')) return 'full';
  return 'available';
}

const monthTitle = new Intl.DateTimeFormat('pl-PL', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const longDay = new Intl.DateTimeFormat('pl-PL', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatMonthTitle({ year, month }: Month): string {
  return monthTitle.format(Date.UTC(year, month - 1, 1));
}

export function formatDayLong(day: string): string {
  return longDay.format(toUtcDate(day));
}
