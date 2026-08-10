export type Currency = 'NIO' | 'USD';

export type TransactionType = 'income' | 'expense';

export const EXCHANGE_RATE_BUY = 36.2;
export const EXCHANGE_RATE_SELL = 37.14;

export function convertToUsd(amountNio: number, type: TransactionType): number {
  const rate = type === 'income' ? EXCHANGE_RATE_BUY : EXCHANGE_RATE_SELL;
  return amountNio / rate;
}

export function convertAmount(
  amountNio: number,
  currency: Currency,
  type: TransactionType,
): number {
  if (currency === 'NIO') {
    return amountNio;
  }
  return convertToUsd(amountNio, type);
}

export function currencyLabel(currency: Currency): string {
  return currency === 'NIO' ? 'C$' : '$';
}
