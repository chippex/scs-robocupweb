function parseLocalDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new RangeError(`Invalid Nationals date: ${value}`);
  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    throw new RangeError(`Invalid Nationals date: ${value}`);
  }
  return date;
}

const formatDate = (date, options) => new Intl.DateTimeFormat('en-GB', options).format(date);
const fullDate = (date) => formatDate(date, { day: 'numeric', month: 'long', year: 'numeric' });

export function nationalsAvailable(facts) {
  return Boolean(facts.eventName.trim() && facts.startDate.trim());
}

export function formatNationalsDates(startValue, endValue) {
  const start = parseLocalDate(startValue);
  const end = endValue ? parseLocalDate(endValue) : start;
  if (end < start) throw new RangeError('Nationals end date precedes start date');
  if (start.getTime() === end.getTime()) return fullDate(start);
  const sameYear = start.getFullYear() === end.getFullYear();
  const sameMonth = sameYear && start.getMonth() === end.getMonth();
  const first = sameMonth
    ? formatDate(start, { day: 'numeric' })
    : sameYear ? formatDate(start, { day: 'numeric', month: 'long' }) : fullDate(start);
  return `${first} to ${fullDate(end)}`;
}

export function nationalsTiming(startValue, endValue, now = new Date()) {
  const start = parseLocalDate(startValue);
  const end = endValue ? parseLocalDate(endValue) : start;
  if (end < start) throw new RangeError('Nationals end date precedes start date');
  const ordinal = (date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  const today = ordinal(now);
  const days = ordinal(start) - today;
  if (days > 0) return { status: 'Coming up', days };
  return { status: today <= ordinal(end) ? 'Happening now' : 'Finished', days: null };
}

export function nationalsStatus(startValue, endValue, now = new Date()) {
  const { status, days } = nationalsTiming(startValue, endValue, now);
  return days === null ? status : `${status} · ${days} ${days === 1 ? 'day' : 'days'} to go`;
}
