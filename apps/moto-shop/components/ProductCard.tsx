import Link from "next/link";
import { ShoppingCart, CheckCircle, XCircle } from "lucide-react";
import type { Product } from "@/types";

const BADGE_STYLES = {
  nouveau: "bg-brand-green/10 text-brand-green border border-brand-green/20",
  promo: "bg-brand-orange/10 text-brand-orange border border-brand-orange/20",
  bestseller: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
};

const BADGE_LABELS = {
  nouveau: "Nouveau",
  promo: "Promo",
  bestseller: "Best-seller",
};

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="card group flex flex-col hover:border-brand-orange/30 transition-all duration-200">
      {/* Image placeholder */}
      <div className="relative bg-brand-dark aspect-square flex items-center justify-center overflow-hidden">
        <div className="w-20 h-20 text-6xl flex items-center justify-center opacity-30">
          🔧
        </div>
        {product.badge && (
          <span className={`tag absolute top-3 left-3 ${BADGE_STYLES[product.badge]}`}>
            {BADGE_LABELS[product.badge]}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-3 tag bg-brand-orange text-white">
            -{discount}%
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <p className="text-brand-gray text-xs font-medium uppercase tracking-wider mb-1">
            {product.brand}
          </p>
          <Link
            href={`/pieces/${product.id}`}
            className="text-brand-light text-sm font-semibold leading-snug hover:text-brand-orange transition-colors line-clamp-2"
          >
            {product.name}
          </Link>
          <p className="text-brand-gray text-xs mt-1 font-mono">Réf. {product.reference}</p>
        </div>

        {/* Compatibility */}
        {product.compatibleWith && (
          <p className="text-brand-gray text-xs truncate" title={product.compatibleWith.join(", ")}>
            ✓ {product.compatibleWith[0]}
            {product.compatibleWith.length > 1 && ` +${product.compatibleWith.length - 1}`}
          </p>
        )}

        <div className="mt-auto">
          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-brand-light text-lg font-bold">
              {product.price.toFixed(2)} CHF
            </span>
            {product.originalPrice && (
              <span className="text-brand-gray text-sm line-through">
                {product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Stock + Add to cart */}
          <div className="flex items-center gap-2">
            <span
              className={`flex items-center gap-1 text-xs font-medium ${
                product.inStock ? "text-brand-green" : "text-red-400"
              }`}
            >
              {product.inStock ? (
                <><CheckCircle size={12} /> En stock</>
              ) : (
                <><XCircle size={12} /> Rupture</>
              )}
            </span>
            <button
              disabled={!product.inStock}
              className="ml-auto p-2 bg-brand-orange text-white rounded-lg hover:bg-brand-orange-light disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
              aria-label="Ajouter au panier"
            >
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
