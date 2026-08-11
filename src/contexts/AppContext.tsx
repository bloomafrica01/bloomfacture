"use client"
import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react'
import { Invoice, Client, Company, InvoiceStatus } from '@/types'
import { createClient } from '@/utils/supabase/client'

interface AppContextType {
  invoices: Invoice[]
  clients: Client[]
  company: Company | null
  isLoading: boolean
  
  // Invoices actions
  addInvoice: (invoice: Invoice) => Promise<void>
  updateInvoice: (invoice: Invoice) => Promise<void>
  deleteInvoice: (id: string) => Promise<void>
  changeInvoiceStatus: (id: string, status: InvoiceStatus) => Promise<void>
  
  // Clients actions
  addClient: (client: Client) => Promise<void>
  updateClient: (client: Client) => Promise<void>
  deleteClient: (id: string) => Promise<void>
  
  // Company actions
  // Company actions
  updateCompany: (company: Company) => Promise<void>
  
  // Settings
  monthlyGoal: number
  updateMonthlyGoal: (goal: number) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [company, setCompany] = useState<Company | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [monthlyGoal, setMonthlyGoal] = useState(1000000)
  
  // Load monthlyGoal from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedGoal = localStorage.getItem('bloom_monthly_goal')
      if (savedGoal) {
        setMonthlyGoal(parseInt(savedGoal, 10))
      }
    }
  }, [])

  const updateMonthlyGoal = (goal: number) => {
    setMonthlyGoal(goal)
    if (typeof window !== 'undefined') {
      localStorage.setItem('bloom_monthly_goal', goal.toString())
    }
  }
  
  const supabase = createClient()

  const fetchData = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) setIsLoading(true)
      
      const { data: authData, error: authErr } = await supabase.auth.getUser()
      if (authErr || !authData.user) {
        setIsLoading(false)
        return
      }
      
      // Fetch company for the user
      const { data: companyData, error: compErr } = await supabase
        .from('companies')
        .select('*')
        .eq('user_id', authData.user.id)
        .limit(1)
        .maybeSingle()
      
      let currentCompanyData = companyData
      
      if (!currentCompanyData) {
        // Create company on first login
        const companyName = authData.user.user_metadata?.companyName || 'Mon Entreprise'
        const { data: newCompany, error: createErr } = await supabase.from('companies').insert({
          user_id: authData.user.id,
          name: companyName,
          invoice_prefix: 'F-',
          next_invoice_number: 1,
          currency: 'EUR',
          tax_rate: 20
        }).select().single()
        
        if (!createErr && newCompany) {
          currentCompanyData = newCompany
        } else {
          console.error('Failed to create initial company:', createErr)
          alert(`Erreur création entreprise: ${createErr?.message}`)
        }
      } else if (compErr) {
        console.error('Failed to fetch company:', compErr)
        alert(`Erreur lecture entreprise: ${compErr?.message}`)
      }

      if (currentCompanyData) {
        setCompany({
          id: currentCompanyData.id,
          name: currentCompanyData.name,
          email: currentCompanyData.email,
          phone: currentCompanyData.phone,
          address: currentCompanyData.address,
          logoUrl: currentCompanyData.logo_url,
          taxId: currentCompanyData.tax_id,
          invoicePrefix: currentCompanyData.invoice_prefix,
          nextInvoiceNumber: currentCompanyData.next_invoice_number,
          currency: currentCompanyData.currency,
          taxRate: currentCompanyData.tax_rate,
        })
        
        const companyId = currentCompanyData.id

        // Fetch clients
        const { data: clientsData } = await supabase
          .from('clients')
          .select('*')
          .eq('company_id', companyId)
          .order('created_at', { ascending: false })
        
        if (clientsData) {
          setClients(clientsData.map(c => ({
            id: c.id,
            companyId: c.company_id,
            name: c.name,
            email: c.email,
            phone: c.phone,
            address: c.address,
            city: c.city,
            country: c.country,
            notes: c.notes,
            totalInvoiced: c.total_invoiced,
            totalPaid: c.total_paid,
            createdAt: c.created_at
          })))
        }

        // Fetch invoices
        const { data: invoicesData } = await supabase
          .from('invoices')
          .select('*, invoice_items(*)')
          .eq('company_id', companyId)
          .order('created_at', { ascending: false })
          
        if (invoicesData) {
          setInvoices(invoicesData.map(i => ({
            id: i.id,
            companyId: i.company_id,
            clientId: i.client_id,
            invoiceNumber: i.invoice_number,
            status: i.status as InvoiceStatus,
            issueDate: i.issue_date,
            dueDate: i.due_date,
            subtotal: i.subtotal,
            taxRate: i.tax_rate,
            taxAmount: i.tax_amount,
            total: i.total,
            notes: i.notes,
            paymentDate: i.payment_date,
            createdAt: i.created_at,
            items: i.invoice_items?.map((item: any) => ({
              id: item.id,
              description: item.description,
              quantity: item.quantity,
              unitPrice: item.unit_price,
              total: item.total,
              sortOrder: item.sort_order
            })) || []
          })))
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    if (!company?.id) return;

    const channel = supabase.channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'invoices', filter: `company_id=eq.${company.id}` },
        () => {
          fetchData(false)
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'clients', filter: `company_id=eq.${company.id}` },
        () => {
          fetchData(false)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [company?.id, fetchData, supabase])

  const addInvoice = async (invoice: Invoice) => {
    setInvoices(prev => [invoice, ...prev])
    
    const { error } = await supabase.from('invoices').insert({
      id: invoice.id,
      company_id: invoice.companyId,
      client_id: invoice.clientId,
      invoice_number: invoice.invoiceNumber,
      status: invoice.status,
      issue_date: invoice.issueDate,
      due_date: invoice.dueDate,
      subtotal: invoice.subtotal,
      tax_rate: invoice.taxRate,
      tax_amount: invoice.taxAmount,
      total: invoice.total,
      notes: invoice.notes,
      payment_date: invoice.paymentDate,
    })
    
    if (error) {
      alert(`Erreur lors de l'enregistrement de la facture: ${error.message}`)
      fetchData(false)
      return
    } else {
      // Insert items
      if (invoice.items && invoice.items.length > 0) {
        const itemsToInsert = invoice.items.map((item, index) => ({
          invoice_id: invoice.id,
          description: item.description,
          quantity: item.quantity,
          unit_price: item.unitPrice,
          total: item.total,
          sort_order: item.sortOrder ?? index
        }))
        const { error: itemsError } = await supabase.from('invoice_items').insert(itemsToInsert)
        if (itemsError) {
          console.error('Error adding invoice items:', itemsError)
        }
      }

      // update nextInvoiceNumber in companies
      await supabase.from('companies')
        .update({ next_invoice_number: company!.nextInvoiceNumber + 1 })
        .eq('id', company!.id)
      setCompany(prev => prev ? { ...prev, nextInvoiceNumber: prev.nextInvoiceNumber + 1 } : null)
    }
  }

  const updateInvoice = async (updated: Invoice) => {
    setInvoices(prev => prev.map(i => i.id === updated.id ? updated : i))
    
    const { error } = await supabase.from('invoices').update({
      client_id: updated.clientId,
      invoice_number: updated.invoiceNumber,
      status: updated.status,
      issue_date: updated.issueDate,
      due_date: updated.dueDate,
      subtotal: updated.subtotal,
      tax_rate: updated.taxRate,
      tax_amount: updated.taxAmount,
      total: updated.total,
      notes: updated.notes,
      payment_date: updated.paymentDate,
    }).eq('id', updated.id)

    if (error) {
      console.error('Error updating invoice:', error)
      fetchData(false)
    } else {
      // Update items by deleting old ones and inserting new ones
      await supabase.from('invoice_items').delete().eq('invoice_id', updated.id)
      if (updated.items && updated.items.length > 0) {
        const itemsToInsert = updated.items.map((item, index) => ({
          invoice_id: updated.id,
          description: item.description,
          quantity: item.quantity,
          unit_price: item.unitPrice,
          total: item.total,
          sort_order: item.sortOrder ?? index
        }))
        const { error: itemsError } = await supabase.from('invoice_items').insert(itemsToInsert)
        if (itemsError) {
          console.error('Error updating invoice items:', itemsError)
        }
      }
    }
  }

  const deleteInvoice = async (id: string) => {
    setInvoices(prev => prev.filter(i => i.id !== id))
    // Note: Due to RLS or FK constraints, you might need to delete items first if ON DELETE CASCADE is not set.
    await supabase.from('invoice_items').delete().eq('invoice_id', id)
    const { error } = await supabase.from('invoices').delete().eq('id', id)
    if (error) {
      console.error('Error deleting invoice:', error)
      fetchData(false)
    }
  }

  const changeInvoiceStatus = async (id: string, status: InvoiceStatus) => {
    setInvoices(prev => prev.map(i => i.id === id ? { ...i, status } : i))
    const { error } = await supabase.from('invoices').update({ status }).eq('id', id)
    if (error) {
      console.error('Error changing status:', error)
      fetchData(false)
    }
  }

  const addClient = async (client: Client) => {
    setClients(prev => [client, ...prev])
    const { error } = await supabase.from('clients').insert({
      id: client.id,
      company_id: client.companyId,
      name: client.name,
      email: client.email || null,
      phone: client.phone || null,
      address: client.address || null,
      city: client.city || null,
      country: client.country,
      notes: client.notes || null,
      total_invoiced: client.totalInvoiced,
      total_paid: client.totalPaid
    })
    
    if (error) {
      console.error('Error adding client:', error)
      alert(`Erreur lors de l'ajout du client: ${error.message}`)
      fetchData(false)
    }
  }

  const updateClient = async (updated: Client) => {
    setClients(prev => prev.map(c => c.id === updated.id ? updated : c))
    const { error } = await supabase.from('clients').update({
      name: updated.name,
      email: updated.email || null,
      phone: updated.phone || null,
      address: updated.address || null,
      city: updated.city || null,
      country: updated.country,
      notes: updated.notes || null,
      total_invoiced: updated.totalInvoiced,
      total_paid: updated.totalPaid
    }).eq('id', updated.id)

    if (error) {
      console.error('Error updating client:', error)
      fetchData(false)
    }
  }

  const deleteClient = async (id: string) => {
    setClients(prev => prev.filter(c => c.id !== id))
    const { error } = await supabase.from('clients').delete().eq('id', id)
    if (error) {
      console.error('Error deleting client:', error)
      fetchData(false)
    }
  }
  
  const updateCompany = async (updated: Company) => {
    setCompany(updated)
    const { error } = await supabase.from('companies').update({
      name: updated.name,
      email: updated.email,
      phone: updated.phone,
      address: updated.address,
      logo_url: updated.logoUrl,
      tax_id: updated.taxId,
      invoice_prefix: updated.invoicePrefix,
      next_invoice_number: updated.nextInvoiceNumber,
      currency: updated.currency,
      tax_rate: updated.taxRate
    }).eq('id', updated.id)

    if (error) {
      console.error('Error updating company:', error)
      fetchData(false)
    }
  }

  return (
    <AppContext.Provider value={{
      invoices, clients, company, isLoading,
      addInvoice, updateInvoice, deleteInvoice, changeInvoiceStatus,
      addClient, updateClient, deleteClient,
      updateCompany,
      monthlyGoal, updateMonthlyGoal
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
