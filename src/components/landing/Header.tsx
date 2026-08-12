'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav shadow-md border-b border-outline-variant/30'
          : 'bg-transparent shadow-sm'
      }`}
      id="navbar"
    >
      <div className="flex justify-between items-center px-margin-mobile md:px-gutter py-4 max-w-container-max mx-auto relative">
        <Link href="/" className="text-headline-md font-headline-md font-bold text-primary">
          BloomFacture
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md"
            href="#fonctionnalites"
          >
            Fonctionnalités
          </Link>
          <Link
            className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md"
            href="#tarifs"
          >
            Tarifs
          </Link>
          <Link
            className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md"
            href="#temoignages"
          >
            Témoignages
          </Link>
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          <Link
            className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors"
            href="/login"
          >
            Connexion
          </Link>
          <Link
            className="magnetic-btn bg-primary-container text-on-primary-container font-label-md text-label-md px-6 py-2.5 font-semibold hover:bg-primary hover:text-on-primary transition-colors rounded-full"
            href="/login"
          >
            Commencer gratuitement
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-on-surface"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface shadow-lg border-b border-outline-variant/30 py-4 px-margin-mobile flex flex-col gap-4">
          <Link
            className="text-on-surface hover:text-primary transition-colors font-label-md text-lg py-2 border-b border-outline-variant/20"
            href="#fonctionnalites"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Fonctionnalités
          </Link>
          <Link
            className="text-on-surface hover:text-primary transition-colors font-label-md text-lg py-2 border-b border-outline-variant/20"
            href="#tarifs"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Tarifs
          </Link>
          <Link
            className="text-on-surface hover:text-primary transition-colors font-label-md text-lg py-2 border-b border-outline-variant/20"
            href="#temoignages"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Témoignages
          </Link>
          
          <div className="flex flex-col gap-3 mt-4">
            <Link
              className="text-center font-label-md text-on-surface border border-outline-variant py-3 rounded-full hover:bg-surface-variant transition-colors"
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Connexion
            </Link>
            <Link
              className="text-center bg-primary text-on-primary font-label-md py-3 font-semibold rounded-full hover:bg-primary/90 transition-colors shadow-md"
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Commencer gratuitement
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
