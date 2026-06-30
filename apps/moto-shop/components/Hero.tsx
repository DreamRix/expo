import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-black via-brand-dark to-brand-black" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)`,
          backgroundSize: "48px 48px",
        }}
      />
      {/* Accent glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse" />
            <span className="text-brand-orange text-sm font-medium">
              Atelier ouvert · Prise de RDV en ligne
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-brand-light leading-[1.05] tracking-tight mb-6">
            Votre moto mérite{" "}
            <span className="text-brand-orange">le meilleur.</span>
          </h1>

          <p className="text-brand-gray text-lg sm:text-xl max-w-xl mb-10 leading-relaxed">
            Pièces détachées, accessoires et entretien professionnel.
            Trouvez les pièces compatibles avec votre moto en quelques secondes.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/pieces" className="btn-primary text-base py-3.5 px-8">
              Explorer les pièces
              <ArrowRight size={18} />
            </Link>
            <Link href="/rendez-vous" className="btn-secondary text-base py-3.5 px-8">
              <Calendar size={18} />
              Prendre rendez-vous
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-14 flex flex-wrap gap-8">
            {[
              { value: "+5 000", label: "Références disponibles" },
              { value: "48h", label: "Livraison Express" },
              { value: "100%", label: "Pièces vérifiées" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl font-bold text-brand-light">{value}</div>
                <div className="text-brand-gray text-sm mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-black to-transparent pointer-events-none" />
    </section>
  );
}
