import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez MotoShop — pièces moto et atelier. Nous répondons sous 24h.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-dark border-b border-brand-border py-14">
        <div className="container-custom">
          <h1 className="section-title mb-3">Contact</h1>
          <p className="section-subtitle">Une question ? On vous répond sous 24h.</p>
        </div>
      </section>

      <div className="container-custom py-14 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-brand-light font-bold text-lg mb-4">Informations</h2>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Téléphone", value: "+41 XX XXX XX XX" },
                  { icon: Mail, label: "Email", value: "contact@motoshop.ch" },
                  { icon: MapPin, label: "Adresse", value: "Votre ville, Suisse" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-brand-card border border-brand-border rounded-lg flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-brand-orange" />
                    </div>
                    <div>
                      <p className="text-brand-gray text-xs">{label}</p>
                      <p className="text-brand-light text-sm font-medium">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={15} className="text-brand-orange" />
                <h3 className="text-brand-light font-semibold text-sm">Horaires atelier</h3>
              </div>
              <div className="space-y-1.5 text-sm">
                {[
                  ["Lundi – Vendredi", "08:00 – 18:00"],
                  ["Samedi", "08:00 – 12:00"],
                  ["Dimanche", "Fermé"],
                ].map(([day, hours]) => (
                  <div key={day} className="flex justify-between">
                    <span className="text-brand-gray">{day}</span>
                    <span className={hours === "Fermé" ? "text-red-400" : "text-brand-light"}>
                      {hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 card p-8">
            <h2 className="text-brand-light font-bold text-lg mb-6">Envoyer un message</h2>
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: "name", label: "Nom complet *", type: "text", placeholder: "Jean Dupont" },
                  { id: "email", label: "Email *", type: "email", placeholder: "jean@exemple.ch" },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id}>
                    <label htmlFor={id} className="text-brand-gray text-sm mb-1.5 block">{label}</label>
                    <input
                      id={id}
                      type={type}
                      placeholder={placeholder}
                      className="w-full bg-brand-black border border-brand-border text-brand-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange placeholder:text-brand-border"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label htmlFor="subject" className="text-brand-gray text-sm mb-1.5 block">Sujet</label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Ex: Question sur une commande"
                  className="w-full bg-brand-black border border-brand-border text-brand-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange placeholder:text-brand-border"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-brand-gray text-sm mb-1.5 block">Message *</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Votre message…"
                  className="w-full bg-brand-black border border-brand-border text-brand-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange placeholder:text-brand-border resize-none"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
