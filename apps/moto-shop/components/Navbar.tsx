"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, User, Menu, X, Wrench, Package } from "lucide-react";

const NAV_LINKS = [
  { href: "/pieces", label: "Pièces & Accessoires", icon: Package },
  { href: "/services", label: "Atelier & Services", icon: Wrench },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-black/95 backdrop-blur-sm border-b border-brand-border">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Moto<span className="text-brand-orange">Shop</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="nav-link">
                {label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/rendez-vous"
              className="hidden sm:inline-flex btn-primary text-sm py-2 px-4"
            >
              Prendre RDV
            </Link>
            <Link
              href="/compte"
              className="p-2 text-brand-gray hover:text-brand-light transition-colors"
              aria-label="Mon compte"
            >
              <User size={20} />
            </Link>
            <Link
              href="/panier"
              className="p-2 text-brand-gray hover:text-brand-light transition-colors relative"
              aria-label="Panier"
            >
              <ShoppingCart size={20} />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-brand-gray hover:text-brand-light transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-brand-border bg-brand-dark">
          <nav className="container-custom py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 py-3 px-3 text-brand-gray hover:text-brand-light hover:bg-brand-card rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {Icon && <Icon size={16} />}
                {label}
              </Link>
            ))}
            <Link
              href="/rendez-vous"
              className="mt-3 btn-primary justify-center"
              onClick={() => setMobileOpen(false)}
            >
              Prendre RDV
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
