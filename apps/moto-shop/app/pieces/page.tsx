import type { Metadata } from "next";
import { SlidersHorizontal } from "lucide-react";
import VehicleSelector from "@/components/VehicleSelector";
import ProductCard from "@/components/ProductCard";
import { FEATURED_PRODUCTS, CATEGORIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pièces & Accessoires",
  description: "Catalogue de pièces détachées et accessoires moto. Filtrez par Année / Marque / Modèle.",
};

const SORT_OPTIONS = [
  { value: "pertinence", label: "Pertinence" },
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
  { value: "nouveau", label: "Nouveautés" },
];

export default function PiecesPage() {
  return (
    <>
      <VehicleSelector />

      <div className="container-custom py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-brand-light">Pièces & Accessoires</h1>
            <p className="text-brand-gray text-sm mt-1">
              {FEATURED_PRODUCTS.length} résultats
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select className="bg-brand-card border border-brand-border text-brand-light text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-brand-orange">
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 space-y-6">
              <FilterGroup title="Catégorie">
                {CATEGORIES.map((cat) => (
                  <FilterCheckbox key={cat.id} label={cat.name} count={cat.count} />
                ))}
              </FilterGroup>

              <FilterGroup title="Marque">
                {["EBC", "DID", "Motul", "Michelin", "NGK", "Brembo"].map((b) => (
                  <FilterCheckbox key={b} label={b} />
                ))}
              </FilterGroup>

              <FilterGroup title="Disponibilité">
                <FilterCheckbox label="En stock uniquement" />
              </FilterGroup>

              <FilterGroup title="Prix (CHF)">
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    className="w-full bg-brand-card border border-brand-border rounded-lg px-3 py-2 text-sm text-brand-light focus:outline-none focus:border-brand-orange"
                  />
                  <span className="text-brand-gray text-sm">–</span>
                  <input
                    type="number"
                    placeholder="Max"
                    className="w-full bg-brand-card border border-brand-border rounded-lg px-3 py-2 text-sm text-brand-light focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </FilterGroup>
            </div>
          </aside>

          {/* Mobile filter bar */}
          <div className="lg:hidden w-full mb-4">
            <button className="flex items-center gap-2 btn-secondary text-sm w-full justify-center">
              <SlidersHorizontal size={16} />
              Filtres
            </button>
          </div>

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {FEATURED_PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination placeholder */}
            <div className="mt-12 flex items-center justify-center gap-2">
              {[1, 2, 3, "...", 12].map((p, i) => (
                <button
                  key={i}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                    p === 1
                      ? "bg-brand-orange text-white"
                      : "text-brand-gray hover:text-brand-light hover:bg-brand-card border border-brand-border"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-brand-light text-sm font-semibold mb-3">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function FilterCheckbox({ label, count }: { label: string; count?: number }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <input
        type="checkbox"
        className="w-4 h-4 accent-brand-orange rounded"
      />
      <span className="text-brand-gray text-sm group-hover:text-brand-light transition-colors flex-1">
        {label}
      </span>
      {count !== undefined && (
        <span className="text-brand-gray text-xs">{count}</span>
      )}
    </label>
  );
}
