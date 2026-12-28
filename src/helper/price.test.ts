// oxlint-disable max-lines-per-function
import { describe, expect, it } from 'vitest';
import { formatCents, formatPrice, fromCents, toCents } from '@/helper/price';

describe('price helpers', () => {
  describe('toCents', () => {
    it('converts decimal amounts and whole numbers to integer cents', () => {
      expect(toCents(0)).toBe(0);
      expect(toCents(19.99)).toBe(1999);
      expect(toCents(10)).toBe(1000);
      expect(toCents(-5.5)).toBe(-550);
    });

    it('rounds fractional cents consistently via toFixed(2)', () => {
      expect(toCents(1.05)).toBe(105);
      expect(toCents(0.1 + 0.2)).toBe(30);
    });

    it('throws for non-finite amounts', () => {
      expect(() => toCents(Number.NaN)).toThrow(/invalid price/i);
      expect(() => toCents(Number.POSITIVE_INFINITY)).toThrow(/invalid price/i);
    });
  });

  describe('fromCents', () => {
    it('converts cents back to major currency units', () => {
      expect(fromCents(0)).toBe(0);
      expect(fromCents(1999)).toBe(19.99);
      expect(fromCents(-250)).toBe(-2.5);
    });
  });

  describe('formatCents and formatPrice', () => {
    it('formats cents using currency and locale options', () => {
      const usd = formatCents(1999, 'USD', 'en-US');
      const eur = formatCents(12500, 'EUR', 'de-DE');

      expect(usd).toBe('$19.99');
      expect(eur).toMatch(/125,00\s*€/);
    });

    it('formats a numeric price as USD currency', () => {
      const formatted = formatPrice(109.95);

      expect(formatted).toBe('$109.95');
    });
  });
});
