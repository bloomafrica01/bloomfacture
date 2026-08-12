'use client';

import Link from 'next/link';
import ShaderCanvas from './ShaderCanvas';


export default function HeroSection() {
  return (
    <section className="relative px-margin-mobile md:px-gutter py-section-gap text-center fade-in-up overflow-hidden rounded-[2rem] mx-4 md:mx-gutter mt-4 visible">
      {/* Shader Canvas */}
      <div className="absolute inset-0 w-full h-full -z-10 opacity-40">
        <ShaderCanvas />
      </div>

      {/* Overlay for legibility */}
      <div className="absolute inset-0 bg-surface/40 -z-10 pointer-events-none"></div>

      <div className="max-w-container-max mx-auto relative z-10 pt-20 pb-10">
        <h1 className="font-display-lg text-display-lg text-on-surface mb-stack-md max-w-4xl mx-auto md:text-display-lg text-headline-lg-mobile fade-in-up delay-100 visible">
          Fini les factures sur Word et Excel. Passez au pro avec BloomFacture.
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-2xl mx-auto fade-in-up delay-200 visible">
          Le logiciel de facturation simple et moderne conçu pour les entrepreneurs africains.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16 fade-in-up delay-300 visible">
          <Link
            className="magnetic-btn bg-primary text-on-primary font-label-md text-label-md px-8 py-3.5 w-full sm:w-auto text-center font-semibold hover:bg-primary/90 transition-colors rounded-full"
            href="/login"
          >
            Commencer gratuitement
          </Link>
          <Link
            className="magnetic-btn bg-white/50 backdrop-blur-sm border border-outline text-on-surface font-label-md text-label-md px-8 py-3.5 w-full sm:w-auto text-center hover:bg-white/80 transition-colors rounded-full"
            href="#fonctionnalites"
          >
            Voir la démo
          </Link>
        </div>

        {/* Dashboard Mockup */}
        <div className="relative max-w-5xl mx-auto rounded-[2rem] border border-outline-variant shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] bg-white overflow-hidden fade-in-up delay-400 float-anim visible">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="BloomFacture Dashboard Mockup"
            className="w-full h-auto object-cover opacity-90 rounded-[2rem]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRUnftmQqME2N8SJMZx8B4lf7V9WTvhEUrAegHGj3IiTGL6Ch5zjWXOSfSimyv5SWDk71yeRkAh9dsNpPCcFu4IlY20eBzm28ApsC8-FnGuBqI_z8Mw4weVjiS20aVAVWHsPGJP9AtFFUYZ64RHY25GCLi2XFf_AUq-cmVImUYGw6_Tn9CJEf4ALhDg8TYC7iIinw-G4-clMjtEgIZzr5P3I6YvtPO0Ehwfmp165rl5XO_N2A_R-2_"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/50 to-transparent pointer-events-none rounded-[2rem]"></div>
        </div>
      </div>
    </section>
  );
}
