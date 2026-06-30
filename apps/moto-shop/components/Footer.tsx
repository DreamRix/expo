import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const FOOTER_LINKS = {
  Boutique: [
    { label: "Pièces & Accessoires", href: "/pieces" },
    { label: "Nouveautés", href: "/pieces?filtre=nouveau" },
    { label: "Promotions", href: "/pieces?filtre=promo" },
    { label: "Catalogue Bihr", href: "https://www.bihr.fr" },
  ],
  Services: [
    { label: "Nos Prestations", href: "/services" },
    { label: "Prendre RDV", href: "/rendez-vous" },
    { label: "Tarifs Atelier", href: "/services#tarifs" },
    { label: "Blog & Conseils", href: "/blog" },
  ],
  Informations: [
    { label: "À propos", href: "/a-propos" },
    { label: "Contact", href: "/contact" },
    { label: "CGV", href: "/cgv" },
    { label: "Politique de confidentialité", href: "/confidentialite" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-border">
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-white font-bold text-lg">
                Moto<span className="text-brand-orange">Shop</span>
              </span>
            </Link>
            <p className="text-brand-gray text-sm leading-relaxed mb-6 max-w-xs">
              Spécialiste indépendant de la pièce moto et de l&apos;entretien. Qualité, rapidité et passion.
            </p>
            <div className="flex flex-col gap-2.5 text-brand-gray text-sm">
              <a href="tel:+41XXXXXXXXX" className="flex items-center gap-2 hover:text-brand-orange transition-colors">
                <Phone size={14} /> +41 XX XXX XX XX
              </a>
              <a href="mailto:contact@motoshop.ch" className="flex items-center gap-2 hover:text-brand-orange transition-colors">
                <Mail size={14} /> contact@motoshop.ch
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={14} /> Suisse — votre région
              </span>
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {["Instagram", "Facebook"].map((network) => (
              <a
                key={network}
                href="#"
                className="p-2 bg-brand-card border border-brand-border rounded-lg text-brand-gray hover:text-brand-orange hover:border-brand-orange/40 transition-all text-xs font-bold"
                aria-label={network}
              >
                {network[0]}
              </a>
            ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-brand-light text-sm font-semibold mb-4">{section}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-brand-gray text-sm hover:text-brand-orange transition-colors"
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-border">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-brand-gray text-xs">
          <p>© {new Date().getFullYear()} MotoShop. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <span>🇨🇭 Suisse · CHF</span>
            <span>TVA 8.1% incluse</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
