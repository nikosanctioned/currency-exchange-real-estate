import { Price } from "@/components/price";
import { type Property } from "@/data/properties";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-sand/80 bg-white/80 shadow-soft backdrop-blur">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-sand via-white to-paper">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(231,111,81,0.25),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(29,91,114,0.25),transparent_40%)]" />
        <div className="absolute bottom-4 left-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-ink shadow">
          {property.tag}
        </div>
        <div className="absolute right-4 top-4 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-xs font-semibold text-ink">
          Фото скоро
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="text-lg font-semibold text-ink">{property.name}</h3>
          <p className="text-sm text-stone-500">{property.location}</p>
        </div>
        <div className="mt-auto grid gap-3 text-sm text-stone-600">
          <div className="flex items-center justify-between">
            <span>Цена</span>
            <span className="text-base font-semibold text-ink">
              <Price amountThb={property.priceThb} />
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Площадь</span>
            <span className="font-semibold text-ink">
              {property.areaSqm} м²
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
