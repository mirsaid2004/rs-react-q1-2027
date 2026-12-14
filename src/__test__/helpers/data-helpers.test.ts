import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { formatRelativeIntl, getWeekDay } from '../../helpers/date-helpers';

describe('date-helpers', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Monday, Dec 14, 2026 at 12:00:00 UTC
    vi.setSystemTime(new Date('2026-12-14T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('formatRelativeIntl', () => {
    const baseMs = Date.parse('2026-12-14T12:00:00.000Z');

    it('returns "just now" when difference is less than 30 seconds', () => {
      expect(formatRelativeIntl(baseMs - 15_000, baseMs, 'en')).toBe('just now');
      expect(formatRelativeIntl(baseMs + 20_000, baseMs, 'en')).toBe('just now');
    });

    it('formats minutes, hours, days, weeks, months, and years in narrow English', () => {
      const minuteMs = 60_000;
      const hourMs = 3_600_000;
      const dayMs = 86_400_000;

      expect(formatRelativeIntl(baseMs - 5 * minuteMs, baseMs, 'en')).toBe('5m ago');
      expect(formatRelativeIntl(baseMs + 3 * hourMs, baseMs, 'en')).toBe('in 3h');
      expect(formatRelativeIntl(baseMs - 2 * dayMs, baseMs, 'en')).toBe('2d ago');
      expect(formatRelativeIntl(baseMs + 14 * dayMs, baseMs, 'en')).toBe('in 2w');
      expect(formatRelativeIntl(baseMs - 60 * dayMs, baseMs, 'en')).toBe('2mo ago');
      expect(formatRelativeIntl(baseMs + 400 * dayMs, baseMs, 'en')).toBe('next yr.');
    });
  });

  describe('getWeekDay', () => {
    it('returns "Today", "Tomorrow", or the weekday abbreviation', () => {
      expect(getWeekDay('2026-12-14T15:00:00.000Z')).toBe('Today');
      expect(getWeekDay('2026-12-15T15:00:00.000Z')).toBe('Tomorrow');
      expect(getWeekDay('2026-12-18T12:00:00.000Z')).toBe('Fri');
    });
  });
});
