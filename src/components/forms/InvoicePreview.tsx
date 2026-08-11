import React from 'react'
import { formatCurrency, formatDate } from '@/lib/utils'
import { QrCode } from 'lucide-react'
import { useApp } from '@/contexts/AppContext'

export function InvoicePreview({ data, client }: { data: any, client: any }) {
  const { company } = useApp()
  const subtotal = data.items?.reduce((acc: number, item: any) => acc + ((item.quantity || 0) * (item.unitPrice || 0)), 0) || 0
  const taxAmount = subtotal * ((data.taxRate || 0) / 100)
  const total = subtotal + taxAmount

  return (
    <div className="bg-white p-4 sm:p-8 rounded-xl shadow-lg border border-slate-200 flex flex-col text-sm relative overflow-hidden">
      {/* Filigrane discret */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl sm:text-9xl font-bold text-slate-50 opacity-50 select-none pointer-events-none -rotate-45">
        APERÇU
      </div>

      {/* Header */}
      <div className="flex flex-row justify-between items-start gap-2 sm:gap-0 mb-6 sm:mb-10">
        <div>
          <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-sky-500 flex items-center justify-center mb-2 sm:mb-3">
            <span className="text-white text-lg sm:text-xl font-serif italic font-bold">
              {company?.name ? company.name.charAt(0).toLowerCase() : 'b'}
            </span>
          </div>
          <h2 className="font-bold text-slate-900 text-sm sm:text-base">{company?.name || 'Mon Entreprise'}</h2>
          <p className="text-slate-500 text-[10px] sm:text-xs">
            {company?.address}
          </p>
          <p className="text-slate-500 text-[10px] sm:text-xs">
            {company?.email} {company?.phone ? ` | ${company.phone}` : ''}
          </p>
        </div>
        <div className="text-right mt-0">
          <h1 className="text-xl sm:text-3xl font-bold font-serif italic text-sky-500 mb-1 sm:mb-2">FACTURE</h1>
          <p className="font-mono text-slate-600 text-[10px] sm:text-xs">N° BROUILLON</p>
        </div>
      </div>

      {/* Client Info & Dates */}
      <div className="flex flex-col sm:flex-row justify-between gap-6 sm:gap-0 mb-6 sm:mb-8 border-b border-slate-100 pb-6 sm:pb-8">
        <div>
          <p className="text-slate-500 text-xs mb-1">Facturé à :</p>
          {client ? (
            <>
              <p className="font-bold text-slate-900">{client.name}</p>
              {client.company && <p className="text-slate-700">{client.company}</p>}
              {client.address && <p className="text-slate-600 text-xs mt-1 max-w-[200px]">{client.address}</p>}
            </>
          ) : (
            <p className="text-slate-400 italic">Aucun client sélectionné</p>
          )}
        </div>
        <div className="text-left sm:text-right flex flex-row sm:flex-col gap-4 sm:gap-2">
          <div>
            <p className="text-slate-500 text-[10px] sm:text-xs mb-0.5">Date d'émission</p>
            <p className="font-mono text-slate-900 text-sm">{data.issueDate ? formatDate(data.issueDate) : '-'}</p>
          </div>
          <div>
            <p className="text-slate-500 text-[10px] sm:text-xs mb-0.5">Date d'échéance</p>
            <p className="font-mono text-slate-900 text-sm">{data.dueDate ? formatDate(data.dueDate) : '-'}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="flex-1">
        <div className="grid grid-cols-12 gap-1 sm:gap-2 border-b border-slate-200 pb-2 mb-2 text-[9px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <div className="col-span-5 sm:col-span-4">Description</div>
          <div className="col-span-1 sm:col-span-2 text-center">Qté</div>
          <div className="col-span-3 text-right">Prix Unit.</div>
          <div className="col-span-3 text-right">Total</div>
        </div>
        
        {data.items?.map((item: any, idx: number) => (
          <div key={idx} className="grid grid-cols-12 gap-1 sm:gap-2 py-2 text-[10px] sm:text-sm text-slate-700 border-b border-slate-50 last:border-0">
            <div className="col-span-5 sm:col-span-4 font-medium pr-1 sm:pr-2 leading-tight">{item.description || <span className="text-slate-300 italic">Description</span>}</div>
            <div className="col-span-1 sm:col-span-2 text-center font-mono">{item.quantity || 0}</div>
            <div className="col-span-3 text-right font-mono whitespace-nowrap">{formatCurrency(item.unitPrice || 0)}</div>
            <div className="col-span-3 text-right font-mono font-medium text-slate-900 whitespace-nowrap">{formatCurrency((item.quantity || 0) * (item.unitPrice || 0))}</div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="mt-6 sm:mt-8 flex justify-end">
        <div className="w-full sm:w-1/2 space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between text-slate-600 border-b border-slate-100 pb-2">
            <span>Sous-total</span>
            <span className="font-mono">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-600 border-b border-slate-100 pb-2">
            <span>TVA ({data.taxRate || 0}%)</span>
            <span className="font-mono">{formatCurrency(taxAmount)}</span>
          </div>
          <div className="flex justify-between text-sky-600 font-bold text-base sm:text-lg pt-1">
            <span>Total TTC</span>
            <span className="font-mono">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      {/* Footer details (Notes, Bank, Signature) */}
      <div className="mt-6 sm:mt-8 pt-6 border-t border-slate-200 flex flex-col sm:grid sm:grid-cols-12 gap-6 sm:gap-4">
        <div className="sm:col-span-8 space-y-4">
          {data.notes && (
            <div>
              <p className="text-slate-500 text-[10px] sm:text-xs font-semibold mb-1 uppercase tracking-wider">Notes & Conditions</p>
              <p className="text-slate-600 text-[10px] sm:text-xs whitespace-pre-wrap">{data.notes}</p>
            </div>
          )}
          <div>
            <p className="text-slate-500 text-[10px] sm:text-xs font-semibold mb-1 uppercase tracking-wider">Informations de paiement</p>
            <div className="text-[10px] sm:text-xs text-slate-600 font-mono space-y-0.5">
              <p>Banque : CBAO Groupe Attijariwafa</p>
              <p>IBAN : SN12 3456 7890 1234 5678 90</p>
              <p>BIC : CBAOSNDA</p>
            </div>
          </div>
        </div>
        <div className="sm:col-span-4 flex flex-row sm:flex-col items-center sm:items-end justify-between mt-4 sm:mt-0">
          <div className="text-left sm:text-center w-1/2 sm:w-full">
            <p className="text-slate-500 text-[10px] sm:text-xs font-semibold mb-4 sm:mb-8 uppercase tracking-wider">Signature & Cachet</p>
            <div className="border-b border-slate-300 w-full mb-1"></div>
            <p className="text-slate-400 text-[9px] sm:text-[10px] italic">Pour accord</p>
          </div>
          <div className="mt-0 sm:mt-4 flex items-center justify-center p-2 border border-slate-100 rounded-md bg-slate-50 shrink-0">
            <QrCode className="w-8 h-8 sm:w-10 sm:h-10 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  )
}
