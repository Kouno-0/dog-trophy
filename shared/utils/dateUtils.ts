import { format } from 'date-fns';

export function toDateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function toYearMonth(date: Date): string {
  return format(date, 'yyyy-MM');
}

export function formatDisplayDate(date: Date): string {
  return format(date, 'yyyy/MM/dd');
}

export function formatDisplayDateTime(date: Date): string {
  return format(date, 'yyyy/MM/dd HH:mm');
}
