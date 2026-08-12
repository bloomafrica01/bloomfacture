export default function TestimonialsSection() {
  return (
    <section className="bg-surface-container-low py-section-gap px-margin-mobile md:px-gutter mt-16" id="temoignages">
      <div className="max-w-container-max mx-auto">
        <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-16 md:text-headline-lg text-headline-lg-mobile fade-in-up visible">
          Ce que disent nos clients
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Testimonial 1 */}
          <div className="bg-surface p-8 rounded-xl border border-outline-variant/50 shadow-sm fade-in-up delay-100 visible">
            <div className="flex gap-1 text-tertiary mb-4">
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface mb-6 italic">
              "Avant BloomFacture, je passais mes weekends à refaire mes factures sur Excel. 
              Maintenant, ça me prend littéralement 2 minutes par client. Un vrai gain de temps !"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-headline-md">
                AD
              </div>
              <div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">Amadou D.</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Consultant IT, Dakar</p>
              </div>
            </div>
          </div>
          
          {/* Testimonial 2 */}
          <div className="bg-surface p-8 rounded-xl border border-outline-variant/50 shadow-sm fade-in-up delay-200 visible">
            <div className="flex gap-1 text-tertiary mb-4">
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface mb-6 italic">
              "Le fait que la TVA soit automatiquement calculée et que l'interface soit 
              aussi épurée me donne une image beaucoup plus professionnelle auprès de mes clients."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-headline-md">
                MC
              </div>
              <div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">Marie C.</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Designer Graphique, Abidjan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
