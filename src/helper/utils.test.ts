// oxlint-disable max-lines-per-function
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { attachSearchParams, formatMonthYear, sleep } from '@/helper/utils';

describe('utils helpers', () => {
  describe('sleep', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('resolves only after the requested duration elapses', async () => {
      let settled = false;
      const promise = sleep(1000).then(() => {
        settled = true;
      });

      await vi.advanceTimersByTimeAsync(999);
      expect(settled).toBe(false);

      await vi.advanceTimersByTimeAsync(1);
      await promise;

      expect(settled).toBe(true);
    });
  });

  describe('attachSearchParams', () => {
    it('appends defined values and skips undefined, null, or empty-string values', () => {
      const params = new URLSearchParams({ existing: '1' });

      attachSearchParams(params, {
        page: 2,
        category: 'bags',
        missing: undefined,
        empty: '',
        nothing: null,
      });

      expect(params.toString()).toBe('existing=1&page=2&category=bags');
    });
  });

  describe('formatMonthYear', () => {
    it('formats an ISO date string into short month and year using the given timeZone', () => {
      const formatted = formatMonthYear('2026-12-29T00:00:00Z', {
        locale: 'en-US',
        timeZone: 'UTC',
      });

      expect(formatted).toBe('Dec 2026');
    });
  });
});
