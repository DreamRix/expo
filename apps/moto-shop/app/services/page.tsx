import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Tag, CheckCircle } from "lucide-react";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Atelier & Services",
  description: "Prestations d'entretien et de mécanique moto. Révision, vidange, freins, diagnostic. Prenez RDV en ligne.",
};

const GUARANTEES = [
  "Pièces d'origine ou équivalent OEM",
  "Main-d'œuvre garantie 3 mois",
  "Devis gratuit avant intervention",
  "Rapport d'intervention détaillé",
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-brand-dark border-b border-brand-border py-14">
        <div className="container-custom">
          <h1 className="section-title mb-3">Atelier & Services</h1>
          <p className="section-subtitle max-w-xl">
            Confiez votre moto à un passionné. Interventions soignées, transparence tarifaire et délais respectés.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {SERVICES.map((service) => (
            <div key={service.id} className="card p-7 flex gap-5 hover:border-brand-orange/40 transition-all">
              <span className="text-4xl shrink-0">{service.icon}</span>
              <div className="flex-1 min-w-0">
                <h2 className="text-brand-light font-bold text-lg mb-2">{service.name}</h2>
                <p className="text-brand-gray text-sm leading-relaxed mb-4">{service.description}</p>
                <div className="flex items-center gap-5">
                  <span className="flex items-center gap-1.5 text-brand-gray text-xs">
                    <Clock size={13} /> {service.duration}
                  </span>
                  <span className="flex items-center gap-1.5 text-brand-orange text-xs font-semibold">
                    <Tag size={13} /> {service.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold text-brand-light mb-6">Nos engagements</h2>
            <ul className="space-y-3">
              {GUARANTEES.map((g) => (
                <li key={g} className="flex items-center gap-3 text-brand-gray text-sm">
                  <CheckCircle size={16} className="text-brand-green shrink-0" />
                  {g}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-8 text-center">
            <h3 className="text-xl font-bold text-brand-light mb-3">Réserver une intervention</h3>
            <p className="text-brand-gray text-sm mb-6">
              Choisissez votre prestation et votre créneau horaire en ligne. Confirmation immédiate par email.
            </p>
            <Link href="/rendez-vous" className="btn-primary w-full justify-center">
              Prendre rendez-vous <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
