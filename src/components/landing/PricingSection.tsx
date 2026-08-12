import Link from 'next/link';

export default function PricingSection() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto" id="tarifs">
      <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-4 md:text-headline-lg text-headline-lg-mobile fade-in-up visible">
        Tarifs simples et transparents
      </h2>
      <p className="font-body-lg text-body-lg text-on-surface-variant text-center mb-16 max-w-2xl mx-auto fade-in-up delay-100 visible">
        Choisissez le plan qui correspond à la taille de votre entreprise.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Plan Gratuit */}
        <div className="bg-white p-8 rounded-xl border border-outline-variant glow-card fade-in-up delay-100 visible">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[24px]">Plan Gratuit</h3>
          <div className="mb-6">
            <span className="font-display-lg text-display-lg text-on-surface text-[40px]">0 FCFA</span>
            <span className="text-on-surface-variant">/mois</span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6 pb-6 border-b border-outline-variant/30">
            Pour démarrer sereinement.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
              <span className="material-symbols-outlined text-primary">check</span> 5 factures/mois
            </li>
            <li className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
              <span className="material-symbols-outlined text-primary">check</span> 1 utilisateur
            </li>
            <li className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
              <span className="material-symbols-outlined text-primary">check</span> Modèles basiques
            </li>
          </ul>
          <Link
            className="block w-full py-3 px-4 bg-transparent border border-outline text-on-surface font-label-md text-label-md text-center font-semibold hover:bg-surface-variant transition-colors magnetic-btn rounded-full"
            href="/login"
          >
            Commencer
          </Link>
        </div>

        {/* Plan Pro (Featured) */}
        <div className="bg-primary p-8 rounded-xl border border-primary relative z-10 text-on-primary glow-card fade-in-up delay-200 md:scale-105 hover:!scale-110 visible">
          <div className="absolute top-0 right-0 bg-white text-primary px-3 py-1 rounded-bl-lg rounded-tr-xl font-caption text-caption font-bold uppercase tracking-wider">
            Populaire
          </div>
          <h3 className="font-headline-md text-headline-md mb-2 text-[24px]">Plan Pro</h3>
          <div className="mb-6">
            <span className="font-display-lg text-display-lg text-[40px]">5 000 FCFA</span>
            <span className="opacity-80">/mois</span>
          </div>
          <p className="font-body-md text-body-md opacity-90 mb-6 pb-6 border-b border-on-primary/20">
            Pour les professionnels établis.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 font-body-md text-body-md">
              <span className="material-symbols-outlined text-on-primary">check</span> Factures illimitées
            </li>
            <li className="flex items-center gap-3 font-body-md text-body-md">
              <span className="material-symbols-outlined text-on-primary">check</span> 1 utilisateur
            </li>
            <li className="flex items-center gap-3 font-body-md text-body-md">
              <span className="material-symbols-outlined text-on-primary">check</span> Logo personnalisé
            </li>
            <li className="flex items-center gap-3 font-body-md text-body-md">
              <span className="material-symbols-outlined text-on-primary">check</span> Support prioritaire
            </li>
          </ul>
          <Link
            className="block w-full py-3 px-4 bg-white text-primary font-label-md text-label-md text-center font-semibold hover:bg-surface-variant transition-colors magnetic-btn rounded-full"
            href="/login"
          >
            Choisir Pro
          </Link>
        </div>

        {/* Plan Business */}
        <div className="bg-white p-8 rounded-xl border border-outline-variant glow-card fade-in-up delay-300 visible">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[24px]">Plan Business</h3>
          <div className="mb-6">
            <span className="font-display-lg text-display-lg text-on-surface text-[40px]">15 000 FCFA</span>
            <span className="text-on-surface-variant">/mois</span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6 pb-6 border-b border-outline-variant/30">
            Pour les équipes et agences.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
              <span className="material-symbols-outlined text-primary">check</span> Tout du plan Pro
            </li>
            <li className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
              <span className="material-symbols-outlined text-primary">check</span> Multi-utilisateurs (jusqu'à 5)
            </li>
            <li className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
              <span className="material-symbols-outlined text-primary">check</span> Statistiques avancées
            </li>
          </ul>
          <Link
            className="block w-full py-3 px-4 bg-transparent border border-outline text-on-surface font-label-md text-label-md text-center font-semibold hover:bg-surface-variant transition-colors magnetic-btn rounded-full"
            href="/login"
          >
            Choisir Business
          </Link>
        </div>
      </div>
    </section>
  );
}
