import React from 'react'
import { Mail, Phone, Globe, MapPin, ExternalLink, HeartHandshake } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function SupportPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full animate-in fade-in duration-500 pb-10">
      <div>
        <h1 className="text-3xl font-bold font-serif italic text-slate-900">Aide et Support</h1>
        <p className="text-slate-500 mt-1">Besoin d'aide avec Bloom Facture ? Nous sommes là pour vous.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {/* Contact direct */}
        <Card className="border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm transition-all hover:shadow-md">
          <CardHeader>
            <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-4 text-sky-600">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <CardTitle>Contactez-nous</CardTitle>
            <CardDescription>Notre équipe support est disponible du lundi au vendredi, de 9h à 18h.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 text-slate-600">
              <Mail className="w-5 h-5 text-sky-500" />
              <span>support@bloomagency.com</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Phone className="w-5 h-5 text-sky-500" />
              <span>+221 33 XXX XX XX</span>
            </div>
            <Button className="w-full mt-2 bg-sky-500 hover:bg-sky-600 text-white gap-2">
              <Mail className="w-4 h-4" />
              Envoyer un email
            </Button>
          </CardContent>
        </Card>

        {/* À propos du fabricant */}
        <Card className="border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm transition-all hover:shadow-md">
          <CardHeader>
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-slate-700">
              <div className="font-serif italic font-bold text-xl">b</div>
            </div>
            <CardTitle>À propos de Bloom Agency</CardTitle>
            <CardDescription>Conçu et développé par Bloom Agency, spécialiste des solutions digitales en Afrique.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 text-slate-600">
              <MapPin className="w-5 h-5 text-slate-400" />
              <span>Dakar, Sénégal</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Globe className="w-5 h-5 text-slate-400" />
              <span>www.bloomagency.com</span>
            </div>
            <Button variant="outline" className="w-full mt-2 gap-2">
              <ExternalLink className="w-4 h-4" />
              Visiter notre site web
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Évolution de la Facturation Digitale */}
      <Card className="mt-2 border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-serif italic text-2xl text-sky-500">L'Ère de la Facturation Digitale</CardTitle>
          <CardDescription>Pourquoi passer au numérique transforme votre gestion financière.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="space-y-4 text-sm text-slate-600">
            <p>
              La transition de la facturation papier traditionnelle vers les solutions digitales représente bien plus qu'une simple modernisation technologique. C'est un changement de paradigme qui redéfinit la façon dont les entreprises africaines gèrent leur trésorerie, interagissent avec leurs clients et sécurisent leurs revenus.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-sky-50/50 border border-sky-100">
                <h4 className="font-bold text-sky-700 mb-2">De l'Archive Physique au Cloud</h4>
                <p className="text-xs text-slate-600">
                  Avant, une facture perdue signifiait un retard de paiement. Aujourd'hui, chaque document généré est instantanément sécurisé, archivé et accessible de n'importe où. Fini les classeurs encombrants et les recherches interminables.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-sky-50/50 border border-sky-100">
                <h4 className="font-bold text-sky-700 mb-2">Suivi et Relances Automatisés</h4>
                <p className="text-xs text-slate-600">
                  Le délai de paiement moyen diminue de près de 30% grâce à la facturation électronique. Les statuts en temps réel ("Envoyée", "Vue", "En retard") permettent une relance ciblée, professionnelle et sans friction.
                </p>
              </div>
            </div>
            <p className="mt-4">
              Chez <strong className="text-slate-900">Bloom Facture</strong>, nous avons conçu notre solution pour qu'elle reflète le sérieux de votre entreprise. Une facture digitale propre, précise et instantanée est la première étape vers une croissance maîtrisée et une image de marque premium auprès de vos clients.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
