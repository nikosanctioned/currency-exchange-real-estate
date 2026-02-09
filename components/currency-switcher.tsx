"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { CURRENCIES } from "@/lib/currency";
import { useCurrency } from "@/components/currency-provider";

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          Валюта: <span className="font-semibold">{currency}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        {CURRENCIES.map((code) => (
          <DropdownMenuItem
            key={code}
            onSelect={() => setCurrency(code)}
            className="flex items-center justify-between"
          >
            <span>{code}</span>
            {currency === code ? (
              <span className="text-xs text-emerald-600">Выбрано</span>
            ) : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
