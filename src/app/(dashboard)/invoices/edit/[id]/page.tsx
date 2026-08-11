"use client"
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { InvoiceForm } from '@/components/forms/InvoiceForm'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useApp } from '@/contexts/AppContext'

export default function EditInvoicePage() {
  const params = useParams()
  const router = useRouter()
  const { invoices, updateInvoice, clients } = useApp()
  const [invoice, setInvoice] = useState<any>(null)

  const id = params.id as string

  useEffect(() => {
    const foundInvoice = invoices.find(inv => inv.id === id)
    if (foundInvoice) {
      setInvoice(foundInvoice)
    }
  }, [id, invoices])

  const handleSubmit = (data: any) => {
    const client = clients.find(c => c.id === data.clientId)
    
    const updatedInvoice = {
      ...invoice,
      ...data,
      client: client || invoice.client, // Keep existing if client missing somehow
    }
    
    updateInvoice(updatedInvoice)
    router.push(`/invoices/${id}`)
  }

  if (!invoice) {
    return <div className="p-8">Chargement...</div>
  }

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full animate-in fade-in duration-500 pb-10">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/invoices/${id}`}>
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold font-serif italic text-slate-900">Modifier la Facture</h1>
          <p className="text-slate-500 mt-1">Modifiez les détails de la facture {invoice.invoiceNumber}.</p>
        </div>
      </div>

      <InvoiceForm initialData={invoice} onSubmit={handleSubmit} />
    </div>
  )
}
