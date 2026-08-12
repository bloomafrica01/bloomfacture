export default function FeaturesSection() {
  return (
    <>
      {/* Problem Section */}
      <section className="bg-surface-container-low py-section-gap px-margin-mobile md:px-gutter mt-section-gap">
        <div className="max-w-container-max mx-auto text-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-lg md:text-headline-lg text-headline-lg-mobile fade-in-up visible">
            Pourquoi continuer à perdre du temps ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Item 1 */}
            <div className="bg-surface p-8 rounded-xl border border-outline-variant/50 flex flex-col items-center text-center glow-card fade-in-up delay-100 visible">
              <div className="w-16 h-16 rounded-full bg-error-container text-on-error-container flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[32px]">description</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">
                Factures non professionnelles
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Oubliez les documents brouillons qui font perdre votre crédibilité.
              </p>
            </div>
            
            {/* Item 2 */}
            <div className="bg-surface p-8 rounded-xl border border-outline-variant/50 flex flex-col items-center text-center glow-card fade-in-up delay-200 visible">
              <div className="w-16 h-16 rounded-full bg-error-container text-on-error-container flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[32px]">calculate</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">
                Calculs manuels de TVA (18%)
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Fini les erreurs de calcul sur vos montants TTC.
              </p>
            </div>
            
            {/* Item 3 */}
            <div className="bg-surface p-8 rounded-xl border border-outline-variant/50 flex flex-col items-center text-center glow-card fade-in-up delay-300 visible">
              <div className="w-16 h-16 rounded-full bg-error-container text-on-error-container flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[32px]">money_off</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">
                Suivi des paiements impossible
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Ne courez plus après vos clients, sachez qui vous doit quoi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto" id="fonctionnalites">
        <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-16 md:text-headline-lg text-headline-lg-mobile fade-in-up visible">
          Tout ce dont vous avez besoin pour facturer
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="bg-white p-8 rounded-[16px] border border-outline-variant/50 glow-card fade-in-up delay-100 visible">
            <div className="w-12 h-12 rounded-lg bg-primary-container/10 text-primary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">bolt</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[24px]">
              Factures pro en 2 clics
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Générez des factures élégantes à votre image en quelques secondes. Personnalisez vos couleurs et votre logo.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-[16px] border border-outline-variant/50 glow-card fade-in-up delay-200 visible">
            <div className="w-12 h-12 rounded-lg bg-primary-container/10 text-primary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">percent</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[24px]">
              TVA 18% calculée automatiquement
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Adaptez-vous au contexte FCFA. Les calculs HT, TVA et TTC sont automatisés pour vous éviter toute erreur.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-[16px] border border-outline-variant/50 glow-card fade-in-up delay-300 visible">
            <div className="w-12 h-12 rounded-lg bg-primary-container/10 text-primary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">monitoring</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[24px]">
              Suivi des paiements en temps réel
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Visualisez instantanément quelles factures sont payées, en attente ou en retard avec notre tableau de bord intuitif.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-[16px] border border-outline-variant/50 glow-card fade-in-up delay-400 visible">
            <div className="w-12 h-12 rounded-lg bg-primary-container/10 text-primary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">group</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[24px]">
              Gestion de clients intégrée
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Enregistrez vos clients pour ne plus avoir à ressaisir leurs informations. Facturez-les plus rapidement la prochaine fois.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
