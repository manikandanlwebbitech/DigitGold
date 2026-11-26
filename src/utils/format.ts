export function formatINR(value: number): string {
  return String.fromCharCode(8377) + Math.round(value).toLocaleString('en-IN');
}

export function formatDate(date: string): string {
  const parsed = new Date(date + 'T00:00:00.000Z');
  if (!Number.isFinite(parsed.getTime())) return date;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function formatIST(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (!Number.isFinite(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  }).format(parsed).replace(/\b(am|pm)\b/i, (period) => period.toUpperCase());
}

export function getTodayISTDate(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Kolkata',
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value || '';
  return part('year') + '-' + part('month') + '-' + part('day');
}

export function formatChange(current: number, previous: number): {
  amount: string;
  percent: string;
  direction: 'up' | 'down' | 'same';
} {
  const difference = current - previous;
  const percent = previous === 0 ? 0 : (difference / previous) * 100;
  const sign = difference > 0 ? '+' : difference < 0 ? '-' : '';
  return {
    amount: sign + formatINR(Math.abs(difference)),
    percent: sign + Math.abs(percent).toFixed(2) + '%',
    direction: difference > 0 ? 'up' : difference < 0 ? 'down' : 'same',
  };
}
