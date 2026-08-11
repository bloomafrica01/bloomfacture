"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { InvoiceForm } from '@/components/forms/InvoiceForm'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CheckCircle2, Download, List } from 'lucide-react'
import Link from 'next/link'
import { useApp } from '@/contexts/AppContext'
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalFooter } from '@/components/ui/modal'

export default function NewInvoicePage() {
  const router = useRouter()
  const { addInvoice, company, clients } = useApp()
  const [showSuccess, setShowSuccess] = useState(false)
  const [savedInvoiceId, setSavedInvoiceId] = useState('')

  const handleSubmit = (data: any) => {
    // Generate a new ID and invoice number
    const newId = crypto.randomUUID()
    const invNumber = `${company?.invoicePrefix || 'FAC'}-${String(company?.nextInvoiceNumber || 1).padStart(3, '0')}`
    
    const client = clients.find(c => c.id === data.clientId)
    
    const newInvoice = {
      ...data,
      id: newId,
      invoiceNumber: invNumber,
      companyId: company?.id || '',
      client: client,
      createdAt: new Date().toISOString(),
    }
    
    addInvoice(newInvoice)
    setSavedInvoiceId(newId)
    setShowSuccess(true)
  }

  const handleDownload = () => {
    // In a real app, this might generate a PDF directly. 
    // For now, navigate to the invoice page and trigger print/download.
    router.push(`/invoices/${savedInvoiceId}?print=true`)
  }

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full animate-in fade-in duration-500 relative">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/invoices">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold font-serif italic text-slate-900">Nouvelle Facture</h1>
          <p className="text-slate-500 mt-1">Créez une facture détaillée pour votre client.</p>
        </div>
      </div>

      <InvoiceForm onSubmit={handleSubmit} />

      <Modal open={showSuccess} onOpenChange={setShowSuccess}>
        <ModalContent className="sm:max-w-md">
          <ModalHeader className="flex flex-col items-center justify-center text-center pt-8">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <ModalTitle className="text-2xl">Facture enregistrée !</ModalTitle>
            <ModalDescription className="text-base mt-2">
              Votre facture a été sauvegardée avec succès. Que souhaitez-vous faire maintenant ?
            </ModalDescription>
          </ModalHeader>
          <ModalFooter className="flex-col sm:flex-col gap-3 mt-6 pb-6">
            <Button 
              type="button" 
              className="w-full gap-2 bg-sky-500 hover:bg-sky-600 text-white text-base py-6"
              onClick={handleDownload}
            >
              <Download className="w-5 h-5" /> Enregistrer sur mon appareil
            </Button>
            <Button 
              type="button" 
              variant="outline"
              className="w-full gap-2 text-base py-6 border-slate-200"
              onClick={() => router.push('/invoices')}
            >
              <List className="w-5 h-5" /> Retourner à la liste
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  )
}
