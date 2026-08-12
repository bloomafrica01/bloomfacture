"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { invoiceSchema } from '@/lib/validators'
import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { DatePicker } from '@/components/ui/date-picker'
import { Trash2, Plus, ArrowRight, Calendar, Building2, Eye, X, Save } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { InvoicePreview } from './InvoicePreview'
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalFooter, ModalClose } from '@/components/ui/modal'
import { Client } from '@/types'
import { SubmitHandler } from 'react-hook-form'

export type InvoiceFormValues = {
  clientId: string;
  issueDate: string;
  dueDate: string;
  taxRate: number;
  notes?: string | null;
  items: {
    id?: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
    sortOrder: number;
  }[];
}

export function InvoiceForm({ initialData, onSubmit }: { initialData?: any, onSubmit: (data: InvoiceFormValues) => void }) {
  const { clients, company, addClient } = useApp()
  const [showMobilePreview, setShowMobilePreview] = useState(false)
  
  const [isClientModalOpen, setIsClientModalOpen] = useState(false)
  const [clientFormData, setClientFormData] = useState({ name: '', email: '', phone: '', address: '' })
  
  const form = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema) as any,
    defaultValues: initialData || {
      clientId: '',
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      taxRate: 18,
      notes: '',
      items: [{ description: '', quantity: 1, unitPrice: 0, total: 0, sortOrder: 0 }]
    }
  })

  const { control, handleSubmit, watch, setValue, formState: { errors } } = form
  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  })

  const items = watch('items')
  const taxRate = watch('taxRate') || 0

  // Calculate totals
  const subtotal = items.reduce((acc, item) => acc + ((Number(item.quantity) || 0) * (Number(item.unitPrice) || 0)), 0)
  const taxAmount = subtotal * ((Number(taxRate) || 0) / 100)
  const total = subtotal + taxAmount

  const selectedClient = clients.find(c => c.id === watch('clientId'))

  const handleSaveClient = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!company) {
      alert("Erreur critique: Les informations de l'entreprise sont introuvables. Veuillez rafraîchir la page ou vous reconnecter.");
      return;
    }
    
    const newId = crypto.randomUUID()
    const newClient: Client = {
      id: newId,
      companyId: company.id,
      city: '',
      country: 'Sénégal',
      notes: '',
      totalInvoiced: 0,
      totalPaid: 0,
      ...clientFormData,
      createdAt: new Date().toISOString()
    }
    
    await addClient(newClient)
    setIsClientModalOpen(false)
    setClientFormData({ name: '', email: '', phone: '', address: '' })
    
    // Select the newly created client in the invoice form
    setValue('clientId', newId, { shouldValidate: true })
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      <div className="xl:col-span-7">
        <div className="flex justify-end mb-4">
          <Button 
            type="button" 
            variant="outline" 
            className="gap-2 text-sky-600 border-sky-200 hover:bg-sky-50 shadow-sm"
            onClick={() => setShowMobilePreview(true)}
          >
            <Eye className="w-4 h-4" />
            Aperçu plein écran
          </Button>
        </div>
        <form onSubmit={handleSubmit(onSubmit as SubmitHandler<InvoiceFormValues>)} className="space-y-8">
      {/* Informations générales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Informations Générales</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-slate-700">Client</label>
                <button 
                  type="button"
                  onClick={() => setIsClientModalOpen(true)}
                  className="text-xs text-sky-500 hover:text-sky-600 font-medium flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Ajouter
                </button>
              </div>
              <div className="relative group">
                <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 group-hover:text-sky-500 transition-colors" />
                <Controller
                  name="clientId"
                  control={control}
                  render={({ field }) => (
                    <Select {...field} disabled={clients.length === 0} className={`pl-9 shadow-sm transition-all duration-200 ${errors.clientId ? 'border-red-500 ring-1 ring-red-500' : 'hover:border-sky-300 focus-visible:ring-sky-500'}`}>
                      <option value="" disabled className="text-slate-400">
                        {clients.length === 0 ? "Veuillez créer un client d'abord..." : "Sélectionner un client..."}
                      </option>
                      {clients.map(client => (
                        <option key={client.id} value={client.id}>{client.name}</option>
                      ))}
                    </Select>
                  )}
                />
              </div>
              {errors.clientId && <p className="mt-1 text-sm text-red-500">{errors.clientId.message}</p>}
              {clients.length === 0 && (
                <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-700 flex gap-2 items-start">
                  <div className="shrink-0 mt-0.5">⚠️</div>
                  <p>Vous devez avoir au moins un client pour créer une facture. <button type="button" onClick={() => setIsClientModalOpen(true)} className="font-semibold underline hover:text-amber-800">Créer un client</button></p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date d'émission</label>
                <div className="relative group">
                  <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 group-hover:text-sky-500 transition-colors" />
                  <Controller
                    name="issueDate"
                    control={control}
                    render={({ field }) => (
                      <DatePicker {...field} className={`pl-9 shadow-sm transition-all duration-200 ${errors.issueDate ? 'border-red-500 ring-1 ring-red-500' : 'hover:border-sky-300 focus-visible:ring-sky-500'}`} />
                    )}
                  />
                </div>
                {errors.issueDate && <p className="mt-1 text-sm text-red-500">{errors.issueDate.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Échéance</label>
                <div className="relative group">
                  <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 group-hover:text-sky-500 transition-colors" />
                  <Controller
                    name="dueDate"
                    control={control}
                    render={({ field }) => (
                      <DatePicker {...field} className={`pl-9 shadow-sm transition-all duration-200 ${errors.dueDate ? 'border-red-500 ring-1 ring-red-500' : 'hover:border-sky-300 focus-visible:ring-sky-500'}`} />
                    )}
                  />
                </div>
                {errors.dueDate && <p className="mt-1 text-sm text-red-500">{errors.dueDate.message}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lignes de facture */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Détails de la facturation</h2>
        <div className="space-y-4">
          {/* En-têtes */}
          <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider bg-slate-50 px-3 pt-3 rounded-t-lg">
            <div className="col-span-4 pl-2">Description</div>
            <div className="col-span-2 text-center">Qté</div>
            <div className="col-span-3 text-right">Prix Unitaire</div>
            <div className="col-span-3 text-right pr-12">Total</div>
          </div>

          {/* Lignes */}
          {fields.map((field, index) => (
            <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center group py-3 border-b border-slate-100 last:border-0 md:py-2 px-3 transition-colors hover:bg-slate-50/50 rounded-lg">
              <div className="md:col-span-4">
                <Controller
                  name={`items.${index}.description`}
                  control={control}
                  render={({ field }) => (
                    <Input placeholder="Description du service..." {...field} className={`shadow-sm ${errors.items?.[index]?.description ? 'border-red-500' : 'hover:border-sky-300 focus-visible:ring-sky-500'}`} />
                  )}
                />
              </div>
              <div className="md:col-span-2">
                <Controller
                  name={`items.${index}.quantity`}
                  control={control}
                  render={({ field }) => (
                    <Input 
                      type="number" 
                      min="0" 
                      step="0.01" 
                      className="text-center shadow-sm hover:border-sky-300 focus-visible:ring-sky-500"
                      {...field} 
                      onChange={e => {
                        const val = e.target.value;
                        field.onChange(val);
                        setValue(`items.${index}.total`, (Number(val) || 0) * (Number(items[index]?.unitPrice) || 0));
                      }}
                    />
                  )}
                />
              </div>
              <div className="md:col-span-3">
                <Controller
                  name={`items.${index}.unitPrice`}
                  control={control}
                  render={({ field }) => (
                    <Input 
                      type="number" 
                      min="0"
                      className="text-right shadow-sm hover:border-sky-300 focus-visible:ring-sky-500"
                      {...field} 
                      onChange={e => {
                        const val = e.target.value;
                        field.onChange(val);
                        setValue(`items.${index}.total`, (Number(items[index]?.quantity) || 0) * (Number(val) || 0));
                      }}
                    />
                  )}
                />
              </div>
              <div className="md:col-span-3 flex justify-between md:justify-end items-center gap-4">
                <span className="md:hidden text-sm font-medium text-slate-500">Total :</span>
                <span className="font-mono font-medium text-slate-900 w-full text-right truncate">
                  {formatCurrency((Number(items[index]?.quantity) || 0) * (Number(items[index]?.unitPrice) || 0))}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors opacity-100 md:opacity-0 group-hover:opacity-100 rounded-md hover:bg-red-50"
                  disabled={fields.length === 1}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append({ description: '', quantity: 1, unitPrice: 0, total: 0, sortOrder: fields.length })}
            className="mt-4 gap-2 text-sky-500 border-sky-200 hover:bg-sky-50"
          >
            <Plus className="h-4 w-4" />
            Ajouter une ligne
          </Button>
        </div>
      </div>

      {/* Résumé et Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="w-full md:w-1/2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Notes et conditions</label>
          <Controller
            name="notes"
            control={control}
            render={({ field }) => (
              <textarea 
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-base md:text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 min-h-[120px] resize-none"
                placeholder="Ex: Merci pour votre confiance. Paiement à réception."
                {...field}
                value={field.value || ''}
              />
            )}
          />
        </div>

        <div className="w-full md:w-1/3 bg-slate-50 p-6 rounded-xl border border-slate-200">
          <div className="space-y-3">
            <div className="flex justify-between text-sm text-slate-600">
              <span>Sous-total</span>
              <span className="font-mono font-medium">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-600 items-center">
              <span>TVA (%)</span>
              <div className="w-20">
                <Controller
                  name="taxRate"
                  control={control}
                  render={({ field }) => (
                    <Input 
                      type="number" 
                      min="0" 
                      className="h-8 text-right bg-white" 
                      {...field} 
                      onChange={e => field.onChange(e.target.value)}
                    />
                  )}
                />
              </div>
            </div>
            {taxAmount > 0 && (
              <div className="flex justify-between text-sm text-slate-600">
                <span>Montant TVA</span>
                <span className="font-mono">{formatCurrency(taxAmount)}</span>
              </div>
            )}
            <div className="pt-4 border-t border-slate-200 mt-4">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-slate-900">Total TTC</span>
                <span className="text-xl font-bold font-mono text-sky-500">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-end pt-6 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button type="button" className="gap-2 w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white" onClick={handleSubmit((data) => onSubmit({ ...data, status: 'draft', subtotal, taxAmount, total } as any))}>
            <Save className="h-4 w-4" /> Enregistrer la facture
          </Button>
        </div>
      </div>
    </form>
      </div>

      {/* Colonne de droite : Aperçu */}
      <div className="hidden xl:block xl:col-span-5 relative">
        <div className="sticky top-24">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Aperçu en direct
          </h2>
          <InvoicePreview data={watch()} client={selectedClient} />
        </div>
      </div>

      {/* Overlay Aperçu Plein Écran */}
      {showMobilePreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-50 rounded-2xl w-full max-w-4xl max-h-[95vh] flex flex-col relative shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="bg-white border-b border-slate-100 p-4 flex items-center justify-between shrink-0 shadow-sm relative z-10">
              <h2 className="text-lg font-semibold flex items-center gap-2 text-slate-900">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Aperçu de la facture
              </h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setShowMobilePreview(false)}
                className="rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-4 overflow-y-auto flex-1 bg-slate-50">
              <InvoicePreview data={watch()} client={selectedClient} />
            </div>
          </div>
        </div>
      )}

      {/* Modal d'ajout de client */}
      <Modal open={isClientModalOpen} onOpenChange={setIsClientModalOpen}>
        <ModalContent>
          <form onSubmit={handleSaveClient}>
            <ModalHeader>
              <ModalTitle>Ajouter un client</ModalTitle>
            </ModalHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Nom du client *</label>
                <Input 
                  required 
                  value={clientFormData.name} 
                  onChange={e => setClientFormData({...clientFormData, name: e.target.value})} 
                  placeholder="Ex: Jean Dupont" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Email</label>
                  <Input 
                    type="email" 
                    value={clientFormData.email} 
                    onChange={e => setClientFormData({...clientFormData, email: e.target.value})} 
                    placeholder="jean@exemple.com" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Téléphone</label>
                  <Input 
                    value={clientFormData.phone} 
                    onChange={e => setClientFormData({...clientFormData, phone: e.target.value})} 
                    placeholder="+221 XX XXX XX XX" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Adresse complète</label>
                <Input 
                  value={clientFormData.address} 
                  onChange={e => setClientFormData({...clientFormData, address: e.target.value})} 
                  placeholder="123 Rue de la Paix, Dakar" 
                />
              </div>
            </div>
            <ModalFooter>
              <ModalClose asChild>
                <Button type="button" variant="outline">Annuler</Button>
              </ModalClose>
              <Button type="submit" className="bg-sky-500 hover:bg-sky-600 text-white">Enregistrer et Sélectionner</Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>
    </div>
  )
}
