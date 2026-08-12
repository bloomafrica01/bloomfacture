import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant/30 py-12 px-margin-mobile md:px-gutter mt-section-gap">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-6 fade-in-up visible">
        <div className="text-center md:text-left">
          <Link href="/" className="text-headline-sm font-headline-sm font-bold text-primary block mb-2">
            BloomFacture
          </Link>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Simplifiez votre facturation en Afrique.
          </p>
        </div>
        
        <div className="flex gap-6">
          <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-sm text-body-sm">
            Mentions légales
          </Link>
          <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-sm text-body-sm">
            CGU
          </Link>
          <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-sm text-body-sm">
            Contact
          </Link>
        </div>
        
        <div className="font-body-sm text-body-sm text-on-surface-variant">
          &copy; {new Date().getFullYear()} BloomFacture. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
