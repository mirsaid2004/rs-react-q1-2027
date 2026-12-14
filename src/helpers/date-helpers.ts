export function formatRelativeIntl(
  targetMs: number,
  nowMs: number = Date.now(),
  locale?: string,
): string {
  const diffSec = Math.round((targetMs - nowMs) / 1000);
  if (Math.abs(diffSec) < 30) return 'just now';

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style: 'narrow' });

  const minute = 60;
  const hour = minute * 60;
  const day = hour * 24;
  const week = day * 7;
  const month = day * 30;
  const year = day * 365;

  if (Math.abs(diffSec) < hour) {
    return rtf.format(Math.trunc(diffSec / minute), 'minute');
  }
  if (Math.abs(diffSec) < day) {
    return rtf.format(Math.trunc(diffSec / hour), 'hour');
  }
  if (Math.abs(diffSec) < week) {
    return rtf.format(Math.trunc(diffSec / day), 'day');
  }
  if (Math.abs(diffSec) < month) {
    return rtf.format(Math.trunc(diffSec / week), 'week');
  }
  if (Math.abs(diffSec) < year) {
    return rtf.format(Math.trunc(diffSec / month), 'month');
  }

  return rtf.format(Math.trunc(diffSec / year), 'year');
}

export function getWeekDay(date: string) {
  const listWeekNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  let checkDate = new Date();
  const givenDay = new Date(date).getDay();
  let today = checkDate.getDay();
  const isToday = givenDay === today;

  checkDate.setDate(checkDate.getDate() + 1);
  today = checkDate.getDay();

  const isTomorrow = givenDay === today;

  return isToday ? 'Today' : isTomorrow ? 'Tomorrow' : listWeekNames[givenDay];
}
