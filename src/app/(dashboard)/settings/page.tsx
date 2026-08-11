"use client"
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Building2, CreditCard, Save, Receipt, FileText, Users, Mail, UserPlus, Shield, Check, Target } from 'lucide-react'
import { useApp } from '@/contexts/AppContext'
import { Skeleton } from '@/components/ui/skeleton'

export default function SettingsPage() {
  const { company, updateCompany, monthlyGoal, updateMonthlyGoal, isLoading } = useApp()
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  
  const [isSavingGoal, setIsSavingGoal] = useState(false)
  const [savedGoal, setSavedGoal] = useState(false)
  const [goalInput, setGoalInput] = useState(monthlyGoal.toString())

  React.useEffect(() => {
    setGoalInput(monthlyGoal.toString())
  }, [monthlyGoal])

  const [formData, setFormData] = useState({
    name: company?.name || '',
    taxId: company?.taxId || '',
    address: company?.address || '',
    email: company?.email || '',
    phone: company?.phone || ''
  })

  React.useEffect(() => {
    if (company) {
      setFormData({
        name: company.name || '',
        taxId: company.taxId || '',
        address: company.address || '',
        email: company.email || '',
        phone: company.phone || ''
      })
    }
  }, [company])

  const handleSaveCompany = () => {
    setIsSaving(true)
    setTimeout(() => {
      if (company) {
        updateCompany({ ...company, ...formData })
      }
      setIsSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }, 500)
  }

  const handleSaveGoal = () => {
    setIsSavingGoal(true)
    setTimeout(() => {
      updateMonthlyGoal(parseInt(goalInput, 10) || 0)
      setIsSavingGoal(false)
      setSavedGoal(true)
      setTimeout(() => setSavedGoal(false), 3000)
    }, 500)
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full pb-12">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-40" />
          <Skeleton className="h-5 w-96 max-w-full" />
        </div>

        <div className="grid gap-8">
          <Skeleton className="h-[400px] w-full rounded-xl" />
          <Skeleton className="h-[300px] w-full rounded-xl" />
          <Skeleton className="h-[350px] w-full rounded-xl" />
          <Skeleton className="h-[200px] w-full rounded-xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full animate-in fade-in duration-500 pb-12">
      <div>
        <h1 className="text-3xl font-bold font-serif italic text-slate-900">Paramètres</h1>
        <p className="text-slate-500 mt-1">Gérez les préférences de votre entreprise, de facturation et votre équipe.</p>
      </div>

      <div className="grid gap-8">
        {/* Profil de l'entreprise */}
        <Card className="border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-sky-50 text-sky-500 rounded-xl shadow-inner">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-xl">Profil de l'entreprise</CardTitle>
                <CardDescription>Vos informations légales et de contact.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Nom de l'entreprise</label>
                <Input 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  placeholder="Bloom Agency" 
                  className="bg-white focus-visible:ring-sky-500" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Numéro NINEA / SIRET</label>
                <Input 
                  value={formData.taxId} 
                  onChange={(e) => setFormData({...formData, taxId: e.target.value})} 
                  placeholder="Numéro d'immatriculation" 
                  className="bg-white focus-visible:ring-sky-500" 
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Adresse complète</label>
                <Input 
                  value={formData.address} 
                  onChange={(e) => setFormData({...formData, address: e.target.value})} 
                  placeholder="123 Rue de la Paix, Dakar, Sénégal" 
                  className="bg-white focus-visible:ring-sky-500" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email de contact</label>
                <div className="relative">
                  <Input 
                    type="email" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    placeholder="contact@bloom.com" 
                    className="bg-white pl-9 focus-visible:ring-sky-500" 
                  />
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Téléphone</label>
                <Input 
                  type="tel" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  placeholder="+221 XX XXX XX XX" 
                  className="bg-white focus-visible:ring-sky-500" 
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-slate-50/50 border-t border-slate-100 flex justify-end py-4 rounded-b-xl gap-4 items-center">
            {saved && <span className="text-sm text-emerald-600 flex items-center gap-1 font-medium"><Check className="w-4 h-4" /> Enregistré</span>}
            <Button 
              onClick={handleSaveCompany} 
              disabled={isSaving}
              className="bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-all duration-300 hover:scale-[1.02] gap-2"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Enregistrement..." : "Enregistrer les modifications"}
            </Button>
          </CardFooter>
        </Card>

        {/* Équipe et accès */}
        <Card className="border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-50 text-indigo-500 rounded-xl shadow-inner">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-xl">Équipe et Accès</CardTitle>
                <CardDescription>Gérez les membres de votre équipe et leurs permissions.</CardDescription>
              </div>
            </div>
            <Button variant="outline" className="gap-2 text-indigo-600 border-indigo-200 hover:bg-indigo-50 shrink-0">
              <UserPlus className="w-4 h-4" />
              Inviter un membre
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-100 shadow-sm transition-all hover:border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    AM
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Amadou Fall</p>
                    <p className="text-xs text-slate-500">amadou@bloom.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                    <Shield className="w-3 h-3" />
                    Propriétaire
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-100 shadow-sm transition-all hover:border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">
                    S
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Sophie Diop</p>
                    <p className="text-xs text-slate-500">sophie@bloom.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                    Éditeur
                  </span>
                  <Button variant="ghost" size="sm" className="text-slate-400 hover:text-red-500 h-8 px-2">Retirer</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Préférences de facturation */}
        <Card className="border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-50 text-emerald-500 rounded-xl shadow-inner">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-xl">Préférences de facturation</CardTitle>
                <CardDescription>Paramétrez vos factures par défaut (TVA, devise, conditions).</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Taux de TVA par défaut (%)</label>
                <div className="relative">
                  <Input type="number" defaultValue="18" className="bg-white pl-9 focus-visible:ring-emerald-500" />
                  <Receipt className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Devise par défaut</label>
                <select className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-all">
                  <option value="XOF">FCFA (XOF)</option>
                  <option value="EUR">Euro (€)</option>
                  <option value="USD">Dollar ($)</option>
                </select>
              </div>
              <div className="space-y-3 md:col-span-2 pt-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-500" />
                  Conditions de paiement par défaut
                </label>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-emerald-300/20 rounded-lg blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
                  <textarea 
                    className="relative flex w-full rounded-lg border border-slate-200 bg-white p-4 text-sm leading-relaxed ring-offset-background placeholder:text-slate-400 focus-visible:outline-none focus-visible:border-emerald-500 focus-visible:ring-1 focus-visible:ring-emerald-500 min-h-[120px] resize-none shadow-sm transition-all"
                    defaultValue="Paiement exigible à réception. Tout retard de paiement entraînera des pénalités selon la législation en vigueur."
                    placeholder="Saisissez vos conditions de paiement..."
                  />
                </div>
                <p className="text-xs text-slate-500 pl-1">Ces conditions apparaîtront en bas de toutes vos nouvelles factures.</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-slate-50/50 border-t border-slate-100 flex justify-end py-4 rounded-b-xl">
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm transition-all duration-300 hover:scale-[1.02] gap-2">
              <Save className="w-4 h-4" />
              Mettre à jour les préférences
            </Button>
          </CardFooter>
        </Card>
        {/* Tableau de Bord & Objectifs */}
        <Card className="border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-sky-50 text-sky-500 rounded-xl shadow-inner">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-xl">Tableau de Bord & Objectifs</CardTitle>
                <CardDescription>Définissez votre objectif financier mensuel à atteindre.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Objectif mensuel de revenus (FCFA)</label>
                <Input 
                  type="number" 
                  value={goalInput} 
                  onChange={(e) => setGoalInput(e.target.value)} 
                  placeholder="1000000" 
                  className="bg-white focus-visible:ring-sky-500 font-mono" 
                />
                <p className="text-xs text-slate-500 mt-1">Cet objectif sera visible sur le graphique de votre tableau de bord.</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-slate-50/50 border-t border-slate-100 flex justify-end py-4 rounded-b-xl gap-4 items-center">
            {savedGoal && <span className="text-sm text-emerald-600 flex items-center gap-1 font-medium"><Check className="w-4 h-4" /> Enregistré</span>}
            <Button 
              onClick={handleSaveGoal}
              disabled={isSavingGoal}
              className="bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-all duration-300 hover:scale-[1.02] gap-2"
            >
              <Save className="w-4 h-4" />
              {isSavingGoal ? "Enregistrement..." : "Enregistrer l'objectif"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
