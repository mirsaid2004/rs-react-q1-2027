import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { attachSearchParams, getAvgTemp, sleep } from '../../helpers/utils';

// oxlint-disable-next-line max-lines-per-function
describe('utils helpers', () => {
  describe('sleep', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('resolves only after the full duration elapses', async () => {
      const settled = vi.fn();

      const promise = sleep(250).then(settled);
      await vi.advanceTimersByTimeAsync(249);
      expect(settled).not.toHaveBeenCalled();

      await vi.advanceTimersByTimeAsync(1);
      await promise;

      expect(settled).toHaveBeenCalledOnce();
    });
  });

  describe('attachSearchParams', () => {
    it('appends defined values and skips null, undefined, and empty strings', () => {
      const params = new URLSearchParams();

      attachSearchParams(params, {
        name: 'Tashkent',
        count: 4,
        zero: 0,
        flag: false,
        empty: '',
        missing: undefined,
        nothing: null,
      });

      expect(params.get('name')).toBe('Tashkent');
      expect(params.get('count')).toBe('4');
      expect(params.get('zero')).toBe('0');
      expect(params.get('flag')).toBe('false');
      expect(params.has('empty')).toBe(false);
      expect(params.has('missing')).toBe(false);
      expect(params.has('nothing')).toBe(false);
    });
  });

  describe('getAvgTemp', () => {
    it('rounds the average of max and min temperatures to the nearest integer', () => {
      expect(getAvgTemp(20, 10)).toBe(15);
      expect(getAvgTemp(21, 10)).toBe(16);
      expect(getAvgTemp(-3, -6)).toBe(-4);
    });
  });
});
