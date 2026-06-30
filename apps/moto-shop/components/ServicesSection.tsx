import Link from "next/link";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { SERVICES } from "@/lib/data";

export default function ServicesSection() {
  return (
    <section className="py-20 bg-brand-black">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Atelier & Services</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Mon atelier prend en charge votre moto avec soin. Réservez votre créneau directement en ligne.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {SERVICES.map((service) => (
            <div key={service.id} className="card p-6 hover:border-brand-orange/40 transition-all duration-200 group">
              <span className="text-4xl mb-4 block">{service.icon}</span>
              <h3 className="text-brand-light font-semibold text-base mb-2 group-hover:text-brand-orange transition-colors">
                {service.name}
              </h3>
              <p className="text-brand-gray text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <div className="flex flex-col gap-1.5 mt-auto">
                <div className="flex items-center gap-1.5 text-brand-gray text-xs">
                  <Clock size={12} />
                  {service.duration}
                </div>
                <div className="flex items-center gap-1.5 text-brand-orange text-xs font-semibold">
                  <Tag size={12} />
                  {service.price}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div className="relative bg-brand-dark border border-brand-border rounded-2xl p-8 sm:p-12 overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-72 h-72 bg-brand-orange/5 rounded-full blur-[80px] pointer-events-none" />
          <h3 className="text-2xl sm:text-3xl font-bold text-brand-light mb-3">
            Prêt à amener votre moto ?
          </h3>
          <p className="text-brand-gray mb-8 max-w-md mx-auto">
            Choisissez votre prestation, sélectionnez un créneau et recevez votre confirmation par email et SMS.
          </p>
          <Link href="/rendez-vous" className="btn-primary text-base py-3.5 px-8">
            Réserver un créneau <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
