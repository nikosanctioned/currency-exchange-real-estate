import { PropertyCard } from "@/components/property-card";
import { properties } from "@/data/properties";

export default function HomePage() {
  return (
    <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-20 pt-10">
      <section className="flex flex-col gap-4 rounded-3xl border border-sand/80 bg-white/70 p-6 shadow-soft backdrop-blur md:p-10">
        <p className="text-xs uppercase tracking-[0.35em] text-stone-500">
          обзор актуальных предложений
        </p>
        <h2 className="text-3xl font-semibold text-ink md:text-4xl font-[var(--font-fraunces)]">
          Выберите пространство, где солнце становится частью интерьера
        </h2>
        <p className="max-w-2xl text-sm text-stone-600 md:text-base">
          Мы собрали восемь объектов в разных уголках Таиланда — от городских
          апартаментов до вилл у океана. Базовая стоимость хранится в THB,
          переключатель валюты в шапке обновляет цены мгновенно и без мерцания.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </section>
    </main>
  );
}
