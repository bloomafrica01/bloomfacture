"use client"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { INVOICE_STATUSES } from "@/lib/constants"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { useApp } from "@/contexts/AppContext"
import { MoreHorizontal, Eye, FileEdit, Trash2, Download, CheckCircle2, Clock, Send } from "lucide-react"
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'

export function RecentInvoices() {
  const { invoices, changeInvoiceStatus } = useApp()
  const recentInvoices = invoices.slice(0, 5)

  return (
    <Card className="col-span-full lg:col-span-4 p-0 overflow-hidden flex flex-col border-slate-200/60 bg-white shadow-sm">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
        <div>
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">Factures récentes</h3>
          <p className="text-sm text-slate-500 mt-1">Les 5 dernières factures générées.</p>
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-white">
        {/* Mobile View (Cards) */}
        <div className="md:hidden flex flex-col">
          {recentInvoices.map((invoice) => {
            const statusInfo = INVOICE_STATUSES[invoice.status as keyof typeof INVOICE_STATUSES] || { label: 'Inconnu', bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400' };
            return (
              <div key={invoice.id} className="p-4 border-b border-slate-100 flex flex-col gap-3 hover:bg-slate-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <Link href={`/invoices/${invoice.id}`} className="font-mono font-medium text-slate-900 hover:text-sky-600 transition-colors">
                      {invoice.invoiceNumber}
                    </Link>
                    <p className="text-sm text-slate-600 mt-1">{invoice.client?.name}</p>
                  </div>
                  <Badge className={`${statusInfo.bg} ${statusInfo.text} border-transparent shadow-none px-2.5 py-0.5 rounded-full`}>
                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${statusInfo.dot}`}></span>
                    {statusInfo.label}
                  </Badge>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="font-mono font-bold text-slate-900 text-lg">
                    {formatCurrency(invoice.total)}
                  </span>
                  <DropdownMenu.Root>
                    <DropdownMenu.Trigger asChild>
                      <button className="p-2 hover:bg-slate-100 rounded-md transition-colors text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.Content align="end" className="w-48 bg-white rounded-md shadow-lg border border-slate-200 p-1 animate-in fade-in zoom-in-95 z-50">
                        <DropdownMenu.Item asChild className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm">
                          <Link href={`/invoices/${invoice.id}`}>
                            <Eye className="h-4 w-4 text-slate-500" />
                            Voir la facture
                          </Link>
                        </DropdownMenu.Item>
                        <DropdownMenu.Separator className="h-px bg-slate-100 my-1" />
                        {invoice.status !== 'paid' && (
                          <DropdownMenu.Item 
                            onSelect={() => changeInvoiceStatus(invoice.id, 'paid')}
                            className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm text-emerald-600"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            Marquer payée
                          </DropdownMenu.Item>
                        )}
                        {(invoice.status === 'draft' || invoice.status === 'overdue') && (
                          <DropdownMenu.Item 
                            onSelect={() => changeInvoiceStatus(invoice.id, 'pending')}
                            className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm text-amber-600"
                          >
                            <Clock className="h-4 w-4" />
                            Mettre en attente
                          </DropdownMenu.Item>
                        )}
                        {invoice.status === 'draft' && (
                          <DropdownMenu.Item 
                            onSelect={() => changeInvoiceStatus(invoice.id, 'sent')}
                            className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm text-sky-600"
                          >
                            <Send className="h-4 w-4" />
                            Marquer envoyée
                          </DropdownMenu.Item>
                        )}
                      </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Root>
                </div>
              </div>
            )
          })}
        </div>

        {/* Desktop View (Table) */}
        <table className="w-full text-sm text-left whitespace-nowrap hidden md:table">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 font-medium tracking-wider">Facture</th>
              <th className="px-6 py-4 font-medium tracking-wider">Client</th>
              <th className="px-6 py-4 font-medium tracking-wider">Montant</th>
              <th className="px-6 py-4 font-medium tracking-wider">Statut</th>
              <th className="px-6 py-4 font-medium tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentInvoices.map((invoice) => {
              const statusInfo = INVOICE_STATUSES[invoice.status as keyof typeof INVOICE_STATUSES] || { label: 'Inconnu', bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400' };
              return (
                <tr key={invoice.id} className="bg-white border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 font-mono text-slate-900 group-hover:text-sky-600 transition-colors">
                    <Link href={`/invoices/${invoice.id}`}>{invoice.invoiceNumber}</Link>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">
                    {invoice.client?.name}
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-900 font-medium">
                    {formatCurrency(invoice.total)}
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={`${statusInfo.bg} ${statusInfo.text} border-transparent shadow-none px-2.5 py-0.5 rounded-full`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${statusInfo.dot}`}></span>
                      {statusInfo.label}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DropdownMenu.Root>
                      <DropdownMenu.Trigger asChild>
                        <button className="p-2 hover:bg-slate-100 rounded-md transition-colors text-slate-400 hover:text-slate-600">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </DropdownMenu.Trigger>
                      <DropdownMenu.Portal>
                        <DropdownMenu.Content align="end" className="w-48 bg-white rounded-md shadow-lg border border-slate-200 p-1 animate-in fade-in zoom-in-95 z-50">
                          <DropdownMenu.Item asChild className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm">
                            <Link href={`/invoices/${invoice.id}`}>
                              <Eye className="h-4 w-4 text-slate-500" />
                              Voir la facture
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="h-px bg-slate-100 my-1" />
                          <div className="px-2 py-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Changer le statut
                          </div>
                          {invoice.status !== 'paid' && (
                            <DropdownMenu.Item 
                              onSelect={() => changeInvoiceStatus(invoice.id, 'paid')}
                              className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm text-emerald-600"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Marquer comme payée
                            </DropdownMenu.Item>
                          )}
                          {(invoice.status === 'draft' || invoice.status === 'overdue') && (
                            <DropdownMenu.Item 
                              onSelect={() => changeInvoiceStatus(invoice.id, 'pending')}
                              className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm text-amber-600"
                            >
                              <Clock className="h-4 w-4" />
                              Mettre en attente
                            </DropdownMenu.Item>
                          )}
                          {invoice.status === 'draft' && (
                            <DropdownMenu.Item 
                              onSelect={() => changeInvoiceStatus(invoice.id, 'sent')}
                              className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm text-sky-600"
                            >
                              <Send className="h-4 w-4" />
                              Marquer comme envoyée
                            </DropdownMenu.Item>
                          )}
                        </DropdownMenu.Content>
                      </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-slate-100 text-center shrink-0 bg-slate-50/30">
        <Link href="/invoices" className="text-sm font-medium text-slate-700 hover:text-sky-600 hover:underline">
          Voir toutes les factures →
        </Link>
      </div>
    </Card>
  )
}
