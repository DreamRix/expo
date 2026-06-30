export default function BihrBanner() {
  return (
    <section className="py-14 bg-brand-dark border-y border-brand-border">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-brand-gray text-sm uppercase tracking-widest font-medium mb-1">
              Partenaire officiel
            </p>
            <h3 className="text-brand-light text-2xl font-bold">
              Catalogue Bihr disponible
            </h3>
            <p className="text-brand-gray text-sm mt-2 max-w-sm">
              Accédez à l&apos;intégralité du catalogue Bihr — leader européen de la pièce moto — depuis notre partenariat revendeur.
            </p>
          </div>

          <a
            href="https://www.bihr.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 group"
            aria-label="Visiter le site Bihr"
          >
            <div className="bg-brand-card border border-brand-border group-hover:border-brand-orange/50 rounded-xl px-8 py-5 flex flex-col items-center gap-3 transition-all duration-200">
              {/* Bihr logo placeholder — remplace par <img src="/images/bihr-logo.png" /> */}
              <div className="w-24 h-10 bg-brand-border rounded-lg flex items-center justify-center text-brand-gray text-sm font-bold tracking-widest">
                BIHR
              </div>
              <span className="text-brand-orange text-xs font-medium group-hover:underline">
                Voir le catalogue →
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
