export function toCents(amount: number): number {
  const str = amount.toFixed(2);
  const match = /^([+-])?(\d+)(?:\.(\d{1,2}))?$/.exec(str);
  if (!match) {
    throw new Error(`Invalid price: ${amount}`);
  }
  const sign = match[1] === '-' ? -1 : 1;
  const whole = Number(match[2]);
  const frac = Number((match[3] ?? '').padEnd(2, '0'));
  return sign * (whole * 100 + frac);
}

export function fromCents(amount: number): number {
  return amount / 100;
}

export function formatCents(cents: number, currency = 'USD', locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(cents / 100);
}

export function formatPrice(price: number): string {
  return formatCents(toCents(price));
}
