"use client";

import { formatPrice } from "@/lib/currency";
import { useCurrency } from "@/components/currency-provider";

export function Price({ amountThb }: { amountThb: number }) {
  const { currency } = useCurrency();
  return <span>{formatPrice(amountThb, currency)}</span>;
}
