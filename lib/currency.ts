export const CURRENCIES = ["THB", "USD", "EUR", "RUB"] as const;

export type Currency = (typeof CURRENCIES)[number];

export const DEFAULT_CURRENCY: Currency = "THB";

export const CURRENCY_RATES: Record<Currency, number> = {
  THB: 1,
  USD: 0.0286,
  EUR: 0.0263,
  RUB: 2.57,
};

export function parseCurrency(value: string | undefined): Currency {
  if (!value) return DEFAULT_CURRENCY;
  const upper = value.toUpperCase();
  return CURRENCIES.includes(upper as Currency)
    ? (upper as Currency)
    : DEFAULT_CURRENCY;
}

export function formatPrice(amountThb: number, currency: Currency) {
  const converted = amountThb * CURRENCY_RATES[currency];
  const rounded = Math.round(converted);

  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(rounded);
}
