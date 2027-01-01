import { describe, expect, it } from 'vitest';
import {
  addMonths,
  dayStatus,
  formatDayLong,
  formatMonthTitle,
  hourlySlots,
  monthDistance,
  monthWeeks,
  slotStatus,
  toDayKey,
  weekdayIndex,
} from '../src/lib/calendar';

const slots = hourlySlots('9:00', '17:00');
const busy = { 0: ['10:00'], 4: ['9:00'] };
// Friday, 8 January 2027, 12:30 local time.
const now = new Date(2027, 0, 8, 12, 30);

describe('month arithmetic', () => {
  it('crosses the year boundary in both directions', () => {
    expect(addMonths({ year: 2026, month: 12 }, 1)).toEqual({ year: 2027, month: 1 });
    expect(addMonths({ year: 2026, month: 11 }, 2)).toEqual({ year: 2027, month: 1 });
    expect(addMonths({ year: 2027, month: 1 }, -1)).toEqual({ year: 2026, month: 12 });
    expect(monthDistance({ year: 2026, month: 11 }, { year: 2027, month: 1 })).toBe(2);
  });

  it('formats local dates with leading zeros', () => {
    expect(toDayKey(new Date(2027, 0, 5, 0, 0))).toBe('2027-01-05');
    expect(toDayKey(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
  });
});

describe('month grid', () => {
  it('starts weeks on Monday', () => {
    expect(weekdayIndex('2027-01-04')).toBe(0);
    expect(weekdayIndex('2027-01-10')).toBe(6);
    const weeks = monthWeeks({ year: 2027, month: 1 });
    // 1 January 2027 is a Friday.
    expect(weeks[0]).toEqual([null, null, null, null, '2027-01-01', '2027-01-02', '2027-01-03']);
    expect(weeks).toHaveLength(5);
    expect(weeks.every((week) => week.length === 7)).toBe(true);
  });

  it('ends the month on its last day, also in a leap year', () => {
    const days = (year: number, month: number) => monthWeeks({ year, month }).flat().filter(Boolean);
    expect(days(2027, 2)).toHaveLength(28);
    expect(days(2028, 2).at(-1)).toBe('2028-02-29');
    expect(days(2027, 12).at(-1)).toBe('2027-12-31');
  });

  it('names months and days in Polish', () => {
    expect(formatMonthTitle({ year: 2027, month: 1 })).toBe('styczeń 2027');
    expect(formatDayLong('2027-01-08')).toBe('piątek, 8 stycznia 2027');
  });
});

describe('slots', () => {
  it('offers full hours from opening until one hour before closing', () => {
    expect(slots).toEqual(['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00']);
  });

  it('marks busy hours by weekday', () => {
    expect(slotStatus('2027-01-11', '10:00', now, busy)).toBe('busy');
    expect(slotStatus('2027-01-11', '11:00', now, busy)).toBe('free');
  });

  it('marks hours that already started today', () => {
    expect(slotStatus('2027-01-08', '12:00', now, busy)).toBe('past');
    expect(slotStatus('2027-01-08', '13:00', now, busy)).toBe('free');
    expect(slotStatus('2027-01-08', '12:00', new Date(2027, 0, 8, 12, 0), busy)).toBe('past');
  });
});

describe('dayStatus', () => {
  const status = (day: string, at: Date = now) => dayStatus(day, at, slots, busy);

  it('refuses past days and weekends', () => {
    expect(status('2027-01-07')).toBe('past');
    expect(status('2027-01-09')).toBe('weekend');
    expect(status('2027-01-10')).toBe('weekend');
    expect(status('2027-01-11')).toBe('available');
  });

  it('allows today only while a free hour is left', () => {
    expect(status('2027-01-08')).toBe('available');
    expect(status('2027-01-08', new Date(2027, 0, 8, 16, 0))).toBe('full');
  });

  it('allows at most two months ahead, across the year boundary', () => {
    expect(status('2027-03-31')).toBe('available');
    expect(status('2027-04-01')).toBe('outOfRange');
    const november = new Date(2026, 10, 30, 9, 0);
    expect(status('2027-01-29', november)).toBe('available');
    expect(status('2027-02-01', november)).toBe('outOfRange');
  });

  it('treats the previous year as past', () => {
    expect(status('2026-12-31')).toBe('past');
  });
});
