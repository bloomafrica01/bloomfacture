export default function HowItWorksSection() {
  return (
    <section className="bg-surface-container py-section-gap px-margin-mobile md:px-gutter mt-16">
      <div className="max-w-container-max mx-auto">
        <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-16 md:text-headline-lg text-headline-lg-mobile fade-in-up visible">
          Comment ça marche ?
        </h2>
        
        <div className="flex flex-col md:flex-row justify-center items-start gap-8 relative">
          {/* Line connecting steps (desktop) */}
          <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-0.5 bg-outline-variant/30 z-0 fade-in-up visible"></div>
          
          {/* Step 1 */}
          <div className="flex-1 text-center relative z-10 w-full md:w-auto fade-in-up delay-100 visible">
            <div className="w-16 h-16 rounded-full bg-primary text-on-primary font-headline-md flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-surface-container transition-transform duration-300 hover:scale-110">
              1
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">
              Inscris-toi
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Crée ton compte en moins d'une minute.
            </p>
          </div>
          
          {/* Step 2 */}
          <div className="flex-1 text-center relative z-10 w-full md:w-auto fade-in-up delay-200 visible">
            <div className="w-16 h-16 rounded-full bg-primary text-on-primary font-headline-md flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-surface-container transition-transform duration-300 hover:scale-110">
              2
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">
              Crée ta première facture
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Ajoute tes infos, celles du client, et les montants.
            </p>
          </div>
          
          {/* Step 3 */}
          <div className="flex-1 text-center relative z-10 w-full md:w-auto fade-in-up delay-300 visible">
            <div className="w-16 h-16 rounded-full bg-primary text-on-primary font-headline-md flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-surface-container transition-transform duration-300 hover:scale-110">
              3
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">
              Envoie et suis les paiements
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Envoie par email et sois alerté lors du paiement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
