import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { FEATURED_PRODUCTS } from "@/lib/data";

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-brand-dark">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="section-title">Produits en vedette</h2>
            <p className="section-subtitle">Sélection des meilleures ventes du moment.</p>
          </div>
          <Link
            href="/pieces"
            className="hidden sm:flex items-center gap-1.5 text-brand-orange text-sm font-medium hover:underline"
          >
            Voir tout le catalogue <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 sm:hidden text-center">
          <Link href="/pieces" className="btn-secondary">
            Voir tout le catalogue <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
