import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/data";

export default function CategoryGrid() {
  return (
    <section className="py-20 bg-brand-black">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="section-title">Nos catégories</h2>
            <p className="section-subtitle">
              Plus de 5 000 références disponibles, compatibilité garantie.
            </p>
          </div>
          <Link
            href="/pieces"
            className="hidden sm:flex items-center gap-1.5 text-brand-orange text-sm font-medium hover:underline"
          >
            Voir tout <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/pieces?categorie=${cat.slug}`}
              className="group card p-5 flex flex-col items-center text-center gap-3 hover:border-brand-orange/50 hover:bg-brand-card transition-all duration-200"
            >
              <span className="text-3xl">{cat.icon}</span>
              <div>
                <p className="text-brand-light text-sm font-medium group-hover:text-brand-orange transition-colors">
                  {cat.name}
                </p>
                <p className="text-brand-gray text-xs mt-1">{cat.count} références</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 sm:hidden text-center">
          <Link
            href="/pieces"
            className="inline-flex items-center gap-1.5 text-brand-orange text-sm font-medium"
          >
            Voir toutes les catégories <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
