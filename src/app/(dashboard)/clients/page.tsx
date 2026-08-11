"use client"
import React, { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { EmptyState } from '@/components/ui/empty-state'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalTrigger, ModalFooter, ModalClose } from '@/components/ui/modal'
import { Search, Plus, Users, MoreHorizontal, Mail, Phone, MapPin, Edit, Trash2 } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Client } from '@/types'
import { Skeleton } from '@/components/ui/skeleton'

function ClientsContent() {
  const { clients, company, addClient, deleteClient, isLoading } = useApp()
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  
  // Client Form State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '' })

  useEffect(() => {
    if (searchParams.get('new') === 'true') {
      setIsModalOpen(true)
    }
  }, [searchParams])

  const filteredClients = clients.filter(client => {
    const term = searchTerm.toLowerCase()
    return (
      client.name.toLowerCase().includes(term) ||
      (client.email && client.email.toLowerCase().includes(term))
    )
  })

  const handleSaveClient = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!company) {
      alert("Erreur critique: Les informations de l'entreprise sont introuvables. Veuillez rafraîchir la page ou vous reconnecter.");
      return;
    }
    
    const newClient: Client = {
      id: crypto.randomUUID(),
      companyId: company.id,
      city: '',
      country: 'Sénégal',
      notes: '',
      totalInvoiced: 0,
      totalPaid: 0,
      ...formData,
      createdAt: new Date().toISOString()
    }
    // Enregistrer le client
    addClient(newClient)
    setIsModalOpen(false)
    setFormData({ name: '', email: '', phone: '', address: '' })
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full pb-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-9 w-32" />
            <Skeleton className="h-5 w-64 max-w-full" />
          </div>
          <Skeleton className="h-10 w-36 rounded-md" />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 rounded-xl border border-slate-200">
          <Skeleton className="h-10 w-full sm:w-80 rounded-md" />
        </div>
        
        <div className="hidden md:flex flex-col gap-2">
           <Skeleton className="h-12 w-full rounded-md" />
           <Skeleton className="h-16 w-full rounded-md" />
           <Skeleton className="h-16 w-full rounded-md" />
           <Skeleton className="h-16 w-full rounded-md" />
        </div>
        
        <div className="flex md:hidden flex-col gap-4">
           <Skeleton className="h-28 w-full rounded-xl" />
           <Skeleton className="h-28 w-full rounded-xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-serif italic text-slate-900">Clients</h1>
          <p className="text-slate-500 mt-1">Gérez votre répertoire de clients.</p>
        </div>
        
        <Modal open={isModalOpen} onOpenChange={setIsModalOpen}>
          <ModalTrigger asChild>
            <Button className="gap-2 bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-all duration-300 hover:scale-[1.02]">
              <Plus className="h-4 w-4" />
              Nouveau client
            </Button>
          </ModalTrigger>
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
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                    placeholder="Ex: Jean Dupont" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email</label>
                    <Input 
                      type="email" 
                      value={formData.email} 
                      onChange={e => setFormData({...formData, email: e.target.value})} 
                      placeholder="jean@exemple.com" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Téléphone</label>
                    <Input 
                      value={formData.phone} 
                      onChange={e => setFormData({...formData, phone: e.target.value})} 
                      placeholder="+221 XX XXX XX XX" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Adresse complète</label>
                  <Input 
                    value={formData.address} 
                    onChange={e => setFormData({...formData, address: e.target.value})} 
                    placeholder="123 Rue de la Paix, Dakar" 
                  />
                </div>
              </div>
              <ModalFooter>
                <ModalClose asChild>
                  <Button type="button" variant="outline">Annuler</Button>
                </ModalClose>
                <Button type="submit" className="bg-sky-500 hover:bg-sky-600 text-white">Enregistrer</Button>
              </ModalFooter>
            </form>
          </ModalContent>
        </Modal>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="relative w-full sm:w-80 shrink-0">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Rechercher un client..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredClients.length > 0 ? (
        <>
          {/* Mobile View (Cards) */}
          <div className="md:hidden flex flex-col gap-4">
            {filteredClients.map((client, index) => (
              <div 
                key={client.id}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-slate-200/60 flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex justify-between items-start">
                  <div className="font-medium text-slate-900 text-lg">{client.name}</div>
                  <DropdownMenu.Root>
                    <DropdownMenu.Trigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.Content align="end" className="w-48 bg-white rounded-md shadow-lg border border-slate-200 p-1 animate-in fade-in zoom-in-95">
                        <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm">
                          <Edit className="h-4 w-4 text-slate-500" />
                          Modifier
                        </DropdownMenu.Item>
                        <DropdownMenu.Separator className="h-px bg-slate-100 my-1" />
                        <DropdownMenu.Item 
                          onSelect={() => deleteClient(client.id)}
                          className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-red-50 text-red-600 rounded-sm"
                        >
                          <Trash2 className="h-4 w-4" />
                          Supprimer
                        </DropdownMenu.Item>
                      </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Root>
                </div>
                
                <div className="flex flex-col gap-2 text-sm text-slate-600 mt-1">
                  {client.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                      <span className="truncate">{client.email}</span>
                    </div>
                  )}
                  {client.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                      <span>{client.phone}</span>
                    </div>
                  )}
                  {client.address && (
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{client.address}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop View (Table) */}
          <div className="hidden md:block bg-white/50 backdrop-blur-sm rounded-xl shadow-sm border border-slate-200/60 overflow-hidden transition-all duration-300 hover:shadow-lg">
            <Table>
              <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Adresse</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client, index) => (
                <TableRow 
                  key={client.id} 
                  className="group animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <TableCell>
                    <div className="font-medium text-slate-900">{client.name}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1 text-sm text-slate-600">
                      {client.email && (
                        <div className="flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-slate-400" />
                          {client.email}
                        </div>
                      )}
                      {client.phone && (
                        <div className="flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-slate-400" />
                          {client.phone}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {client.address && (
                      <div className="flex items-start gap-1.5 text-sm text-slate-600 max-w-xs">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span className="truncate">{client.address}</span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu.Root>
                      <DropdownMenu.Trigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4 text-slate-400" />
                        </Button>
                      </DropdownMenu.Trigger>
                      <DropdownMenu.Portal>
                        <DropdownMenu.Content align="end" className="w-48 bg-white rounded-md shadow-lg border border-slate-200 p-1 animate-in fade-in zoom-in-95">
                          <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-slate-50 rounded-sm">
                            <Edit className="h-4 w-4 text-slate-500" />
                            Modifier
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="h-px bg-slate-100 my-1" />
                          <DropdownMenu.Item 
                            onSelect={() => deleteClient(client.id)}
                            className="flex items-center gap-2 px-2 py-1.5 text-sm outline-none cursor-pointer hover:bg-red-50 text-red-600 rounded-sm"
                          >
                            <Trash2 className="h-4 w-4" />
                            Supprimer
                          </DropdownMenu.Item>
                        </DropdownMenu.Content>
                      </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        </>
      ) : (
        <EmptyState 
          icon={Users}
          title="Aucun client trouvé"
          description={searchTerm 
            ? "Aucun client ne correspond à votre recherche." 
            : "Vous n'avez pas encore ajouté de client à votre répertoire."}
          action={
            !searchTerm && (
              <Button onClick={() => setIsModalOpen(true)}>Ajouter mon premier client</Button>
            )
          }
        />
      )}
    </div>
  )
}

export default function ClientsPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full pb-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-9 w-32" />
            <Skeleton className="h-5 w-64 max-w-full" />
          </div>
          <Skeleton className="h-10 w-36 rounded-md" />
        </div>
      </div>
    }>
      <ClientsContent />
    </Suspense>
  )
}
