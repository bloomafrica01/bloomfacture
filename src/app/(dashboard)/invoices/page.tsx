"use client"
import React, { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { formatCurrency, formatDate } from '@/lib/utils'
import { INVOICE_STATUSES } from '@/lib/constants'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { EmptyState } from '@/components/ui/empty-state'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Plus, FileText, MoreHorizontal, Eye, CheckCircle2, Clock, Send } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'

export default function InvoicesPage() {
  const router = useRouter()
  const { invoices, changeInvoiceStatus, isLoading } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (invoice.client?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full pb-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-9 w-48" />
            <Skeleton className="h-5 w-64 max-w-full" />
          </div>
          <Skeleton className="h-10 w-40 rounded-md" />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 rounded-xl border border-slate-200">
          <div className="flex gap-2">
            <Skeleton className="h-9 w-20 rounded-full" />
            <Skeleton className="h-9 w-24 rounded-full" />
            <Skeleton className="h-9 w-24 rounded-full" />
          </div>
          <Skeleton className="h-10 w-full sm:w-64 rounded-md" />
        </div>
        
        <div className="hidden md:flex flex-col gap-2">
           <Skeleton className="h-12 w-full rounded-md" />
           <Skeleton className="h-16 w-full rounded-md" />
           <Skeleton className="h-16 w-full rounded-md" />
           <Skeleton className="h-16 w-full rounded-md" />
           <Skeleton className="h-16 w-full rounded-md" />
        </div>
        
        <div className="flex md:hidden flex-col gap-4">
           <Skeleton className="h-32 w-full rounded-xl" />
           <Skeleton className="h-32 w-full rounded-xl" />
           <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-serif italic text-slate-900">Factures</h1>
          <p className="text-slate-500 mt-1">Gérez vos factures et suivez vos paiements.</p>
        </div>
        <Button asChild className="gap-2 bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-all duration-300 hover:scale-[1.02]">
          <Link href="/invoices/new">
            <Plus className="h-4 w-4" />
            Nouvelle facture
          </Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 hide-scrollbar">
          <button 
            onClick={() => setStatusFilter('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${statusFilter === 'all' ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Toutes
          </button>
          {Object.entries(INVOICE_STATUSES).map(([key, status]) => (
            <button 
              key={key}
              onClick={() => setStatusFilter(key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${statusFilter === key ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {status.label}
            </button>
          ))}
        </div>
        
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Rechercher..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredInvoices.length > 0 ? (
        <>
          {/* Mobile View (Cards) */}
          <div className="md:hidden flex flex-col gap-4">
            {filteredInvoices.map((invoice, index) => {
              const status = INVOICE_STATUSES[invoice.status] || { label: 'Inconnu', bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400' };
              return (
                <div 
                  key={invoice.id} 
                  onClick={() => router.push(`/invoices/${invoice.id}`)}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-slate-200/60 flex flex-col gap-3 active:scale-[0.98] transition-transform animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both cursor-pointer"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-mono font-medium text-slate-900">
                        {invoice.invoiceNumber}
                      </div>
                      <p className="text-sm text-slate-600 mt-1 line-clamp-1">{invoice.client?.name || 'Client inconnu'}</p>
                    </div>
                    <Badge className={`${status.bg} ${status.text} border-transparent shadow-none px-2.5 py-0.5 rounded-full shrink-0`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${status.dot}`}></span>
                      {status.label}
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100">
                    <div className="text-xs text-slate-500">
                      {formatDate(invoice.issueDate)}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900 text-base">
                        {formatCurrency(invoice.total)}
                      </span>
                      
                      <div onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu.Root>
                          <DropdownMenu.Trigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenu.Trigger>
                          <DropdownMenu.Portal>
                            <DropdownMenu.Content align="end" className="w-48 bg-white/95 backdrop-blur-md rounded-md shadow-lg border border-slate-200/60 p-1 animate-in fade-in zoom-in-95 z-50">
                              <DropdownMenu.Item 
                                onSelect={() => router.push(`/invoices/${invoice.id}`)}
                                className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-sky-50 rounded-sm text-sky-700"
                              >
                                <Eye className="h-4 w-4" />
                                Voir la facture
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
                  </div>
                </div>
              )
            })}
          </div>

          {/* Desktop View (Table) */}
          <div className="hidden md:block bg-white/50 backdrop-blur-sm rounded-xl shadow-sm border border-slate-200/60 overflow-hidden transition-all duration-300 hover:shadow-lg">
            <Table>
              <TableHeader>
              <TableRow>
                <TableHead>Numéro</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Date d'émission</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice, index) => {
                const status = INVOICE_STATUSES[invoice.status] || { label: 'Inconnu', bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400' };
                return (
                  <TableRow 
                    key={invoice.id} 
                    className="group cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
                    style={{ animationDelay: `${index * 50}ms` }}
                    onClick={() => router.push(`/invoices/${invoice.id}`)}
                  >
                    <TableCell className="font-mono font-medium text-slate-900 group-hover:text-sky-500 transition-colors">
                      <Link href={`/invoices/${invoice.id}`}>{invoice.invoiceNumber}</Link>
                    </TableCell>
                    <TableCell>
                      {invoice.client?.name || 'Client inconnu'}
                    </TableCell>
                    <TableCell className="text-slate-500">
                      {formatDate(invoice.issueDate)}
                    </TableCell>
                    <TableCell className="font-mono font-medium text-slate-900">
                      {formatCurrency(invoice.total)}
                    </TableCell>
                    <TableCell>
                      <Badge className={`${status.bg} ${status.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${status.dot}`}></span>
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Portal>
                          <DropdownMenu.Content align="end" className="w-48 bg-white/95 backdrop-blur-md rounded-md shadow-lg border border-slate-200/60 p-1 animate-in fade-in zoom-in-95 z-50">
                            <DropdownMenu.Item 
                              onSelect={() => router.push(`/invoices/${invoice.id}`)}
                              className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-sky-50 rounded-sm text-sky-700"
                            >
                              <Eye className="h-4 w-4" />
                              Voir la facture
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
                            {/* Retrait de pending status, car on utilise uniquement draft pour en attente */}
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
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </>
      ) : (
        <EmptyState 
          icon={FileText}
          title="Aucune facture trouvée"
          description={searchTerm || statusFilter !== 'all' 
            ? "Aucune facture ne correspond à vos critères de recherche." 
            : "Vous n'avez pas encore créé de facture. Commencez dès maintenant !"}
          action={
            (!searchTerm && statusFilter === 'all') && (
              <Button asChild>
                <Link href="/invoices/new">Créer ma première facture</Link>
              </Button>
            )
          }
        />
      )}
    </div>
  )
}
