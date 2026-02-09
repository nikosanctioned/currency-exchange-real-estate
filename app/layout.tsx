import "./globals.css";

import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Fraunces, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import { CurrencyProvider } from "@/components/currency-provider";
import { CurrencySwitcher } from "@/components/currency-switcher";
import { parseCurrency } from "@/lib/currency";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin", "cyrillic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Каталог недвижимости | Тестовое задание",
  description: "Мини-приложение для списка объектов недвижимости с переключением валюты.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const cookieStore = cookies();
  const currency = parseCurrency(cookieStore.get("currency")?.value);

  return (
    <html lang="ru">
      <body
        className={`${manrope.variable} ${fraunces.variable} font-[var(--font-manrope)]`}
      >
        <div className="relative min-h-screen overflow-hidden bg-paper text-ink">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 top-[-120px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(29,91,114,0.35),transparent_60%)]" />
            <div className="absolute right-[-120px] top-[120px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(231,111,81,0.3),transparent_65%)]" />
            <div className="absolute bottom-[-160px] left-[25%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_40%_50%,rgba(29,91,114,0.2),transparent_65%)]" />
          </div>
          <CurrencyProvider initialCurrency={currency}>
            <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-coral text-white shadow-soft">
                  <span className="text-lg font-semibold">TH</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
                    недвижимость в Таиланде
                  </p>
                  <h1 className="text-xl font-semibold text-ink font-[var(--font-fraunces)]">
                    Каталог резиденций
                  </h1>
                </div>
              </div>
              <CurrencySwitcher />
            </header>
            {children}
          </CurrencyProvider>
        </div>
      </body>
    </html>
  );
}
