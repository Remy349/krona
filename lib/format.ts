import { convertAmount, type Currency, type TransactionType } from '@/lib/currency';

const nioFormatter = new Intl.NumberFormat('es-NI', {
  style: 'currency',
  currency: 'NIO',
  maximumFractionDigits: 2,
});

const nioFormatterCompact = new Intl.NumberFormat('es-NI', {
  style: 'currency',
  currency: 'NIO',
  maximumFractionDigits: 0,
});

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

const usdFormatterCompact = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

const dateTimeFormatter = new Intl.DateTimeFormat('es-MX', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  dateStyle: 'long',
});

export function formatCurrency(
  amountNio: number,
  currency: Currency,
  type: TransactionType,
  compact = false,
): string {
  const value = convertAmount(amountNio, currency, type);

  if (currency === 'NIO') {
    return (compact ? nioFormatterCompact : nioFormatter).format(value);
  }

  return (compact ? usdFormatterCompact : usdFormatter).format(value);
}

export function formatDateTime(iso: string): string {
  return dateTimeFormatter.format(new Date(iso));
}

export function formatAxisValue(amountNio: number, currency: Currency, type: TransactionType): string {
  const value = convertAmount(amountNio, currency, type);
  const prefix = currency === 'NIO' ? 'C$' : '$';
  const abs = Math.abs(value);

  if (abs >= 1000) {
    return `${prefix} ${(value / 1000).toFixed(1).replace('.0', '')}k`;
  }

  return `${prefix} ${Math.round(value)}`;
}

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

export function formatSessionDuration(startedAt: string, endedAt: string | null): string {
  const start = new Date(startedAt).getTime();
  const end = endedAt ? new Date(endedAt).getTime() : Date.now();
  const diffMs = Math.max(0, end - start);
  const totalMinutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} min`;
  }
  if (minutes === 0) {
    return `${hours} h`;
  }
  return `${hours} h ${minutes} min`;
}
