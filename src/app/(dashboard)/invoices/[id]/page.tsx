"use client"
import React, { useEffect, useRef } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { useApp } from '@/contexts/AppContext'
import { formatCurrency, formatDate } from '@/lib/utils'
import { INVOICE_STATUSES } from '@/lib/constants'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalTrigger, ModalFooter, ModalClose, ModalDescription } from '@/components/ui/modal'
import { Select } from '@/components/ui/select'
import { ArrowLeft, Printer, Send, Edit, Download, Trash2, CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

export default function InvoiceDetailPage() {
  const params = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { invoices, company, deleteInvoice, updateInvoice } = useApp()
  
  const id = params.id as string
  const invoice = invoices.find(inv => inv.id === id)
  const invoiceRef = useRef<HTMLDivElement>(null)

  const handleDownloadPDF = async () => {
    if (!invoiceRef.current || !invoice) return;
    
    try {
      const domtoimage = (await import('dom-to-image')).default;
      const { jsPDF } = await import('jspdf');

      const element = invoiceRef.current;
      const width = element.offsetWidth;
      const height = element.offsetHeight;
      
      // We scale the image for better quality
      const scale = 2;
      const dataUrl = await domtoimage.toJpeg(element, {
        quality: 0.98,
        bgcolor: '#ffffff',
        width: width * scale,
        height: height * scale,
        style: {
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          width: `${width}px`,
          height: `${height}px`
        }
      });
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      // Calculate a4 dimensions in mm
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (height * pdfWidth) / width;
      
      pdf.addImage(dataUrl, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Facture_${invoice.invoiceNumber}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert("La génération directe du PDF a échoué. Le mode impression de secours va s'ouvrir.");
      window.print();
    }
  };

  useEffect(() => {
    if (searchParams.get('print') === 'true') {
      // Small timeout to ensure rendering is complete
      const timer = setTimeout(() => {
        window.print()
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [searchParams])

  if (!invoice) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-in fade-in">
        <h2 className="text-2xl font-bold mb-4">Facture introuvable</h2>
        <Button onClick={() => router.push('/invoices')}>Retour aux factures</Button>
      </div>
    )
  }

  const status = INVOICE_STATUSES[invoice.status] || { label: 'Inconnu', bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400' }

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full animate-in fade-in duration-500 pb-10 print:m-0 print:p-0">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/invoices">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold font-serif italic text-slate-900">
                Facture {invoice.invoiceNumber}
              </h1>
              <Select 
                value={invoice.status}
                onChange={(e) => updateInvoice({ ...invoice, status: e.target.value as any })}
                className={`w-auto font-medium ${status.bg} ${status.text} border-none rounded-full px-3 py-1 h-8 text-xs cursor-pointer`}
              >
                {Object.entries(INVOICE_STATUSES).map(([key, val]) => (
                  <option key={key} value={key}>{val.label}</option>
                ))}
              </Select>
            </div>
            <p className="text-slate-500 mt-1">
              Créée le {formatDate(invoice.issueDate)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Status Action Buttons */}
          {(invoice.status === 'draft' || invoice.status === 'overdue') && (
            <Button 
              className="gap-2 bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-all"
              onClick={() => updateInvoice({ ...invoice, status: 'sent' })}
            >
              <Send className="h-4 w-4" />
              Envoyer au client
            </Button>
          )}

          {invoice.status !== 'paid' && (
            <Button 
              variant="outline"
              className="gap-2 border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-all shadow-sm"
              onClick={() => updateInvoice({ ...invoice, status: 'paid' })}
            >
              <CheckCircle className="h-4 w-4" />
              Marquer comme payée
            </Button>
          )}

          <Button variant="outline" className="gap-2" asChild>
            <Link href={`/invoices/edit/${invoice.id}`}>
              <Edit className="h-4 w-4" />
              Modifier
            </Link>
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Imprimer
          </Button>
          <Button variant="outline" className="gap-2" onClick={handleDownloadPDF}>
            <Download className="h-4 w-4" />
            PDF
          </Button>
          
          <Modal>
            <ModalTrigger asChild>
              <Button variant="outline" className="gap-2 text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">
                <Trash2 className="h-4 w-4" />
                Supprimer
              </Button>
            </ModalTrigger>
            <ModalContent>
              <ModalHeader>
                <ModalTitle>Supprimer la facture</ModalTitle>
                <ModalDescription>
                  Êtes-vous sûr de vouloir supprimer la facture {invoice.invoiceNumber} ? Cette action est irréversible.
                </ModalDescription>
              </ModalHeader>
              <ModalFooter>
                <ModalClose asChild>
                  <Button type="button" variant="outline">Annuler</Button>
                </ModalClose>
                <Button type="button" variant="destructive" className="bg-red-600 hover:bg-red-700 text-white" onClick={() => {
                  deleteInvoice(invoice.id);
                  router.push('/invoices');
                }}>
                  Confirmer la suppression
                </Button>
              </ModalFooter>
            </ModalContent>
          </Modal>
        </div>
      </div>

      <div ref={invoiceRef} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden print:shadow-none print:border-none print:rounded-none">
        {/* Invoice Header / Preview */}
        <div className="p-8 md:p-12 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row justify-between gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-sky-500 flex items-center justify-center shadow-md shadow-sky-500/20">
                  <span className="text-white text-2xl font-bold leading-none">b</span>
                </div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">bloomFacture</h1>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">FACTURE</h2>
              <p className="text-slate-500 font-mono mt-2">{invoice.invoiceNumber}</p>
            </div>
            <div className="sm:text-right mt-4 sm:mt-0">
              <h3 className="font-bold text-slate-900 text-lg">{company?.name || 'Mon Entreprise'}</h3>
              <p className="text-slate-500 text-sm mt-1">
                {company?.address}<br />
                {company?.email}
                {company?.phone && <><br />{company.phone}</>}
                {company?.taxId && <><br />NINEA/SIRET: {company.taxId}</>}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Facturé à</p>
              <h3 className="font-bold text-slate-900 text-lg">{invoice.client?.name}</h3>
              <p className="text-slate-500 text-sm mt-1">
                {invoice.client?.address}<br />
                {invoice.client?.city}, {invoice.client?.country}<br />
                {invoice.client?.email}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Date d'émission</p>
                <p className="font-medium text-slate-900">{formatDate(invoice.issueDate)}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Date d'échéance</p>
                <p className="font-medium text-slate-900">{formatDate(invoice.dueDate)}</p>
              </div>
            </div>
          </div>

          {/* Items Table - Redesigned Layout */}
          <div className="w-full mb-8">
            <div className="py-2 border-t-2 border-slate-900">
              {invoice.items?.map((item) => (
                <div key={item.id} className="py-4 border-b border-slate-200/60 text-sm">
                  <div className="font-bold text-slate-900 mb-3 text-base">{item.description}</div>
                  <div className="flex justify-between items-center text-slate-600 bg-slate-50/50 p-3 rounded-lg print:bg-transparent print:p-0 print:border-none">
                    <div className="w-1/3">
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block mb-1">Qté</span> 
                      <span className="font-medium text-slate-700">{item.quantity}</span>
                    </div>
                    <div className="w-1/3 text-center">
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block mb-1">Prix unitaire</span> 
                      <span className="font-mono text-slate-700">{formatCurrency(item.unitPrice)}</span>
                    </div>
                    <div className="w-1/3 text-right">
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block mb-1">Total</span> 
                      <span className="text-slate-900 font-bold font-mono text-base">{formatCurrency(item.total)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-full md:w-1/3">
              <div className="flex justify-between py-2 text-sm text-slate-600">
                <span>Sous-total</span>
                <span className="font-mono">{formatCurrency(invoice.subtotal)}</span>
              </div>
              <div className="flex justify-between py-2 text-sm text-slate-600">
                <span>TVA ({invoice.taxRate}%)</span>
                <span className="font-mono">{formatCurrency(invoice.taxAmount)}</span>
              </div>
              <div className="flex justify-between py-4 mt-2 border-t-2 border-slate-900 items-center">
                <span className="text-lg font-bold text-slate-900 uppercase">Total</span>
                <span className="text-2xl font-bold font-mono text-sky-500">{formatCurrency(invoice.total)}</span>
              </div>
            </div>
          </div>

          {invoice.notes && (
            <div className="mt-12 pt-8 border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Notes</p>
              <p className="text-slate-600 text-sm whitespace-pre-wrap">{invoice.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
