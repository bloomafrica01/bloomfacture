"use client"
import { StatCard } from "@/components/dashboard/StatCard"
import { RevenueChart } from "@/components/dashboard/RevenueChart"
import { RecentInvoices } from "@/components/dashboard/RecentInvoices"
import { QuickActions } from "@/components/dashboard/QuickActions"
import { FileText, CheckCircle2, AlertCircle, Clock } from "lucide-react"
import { useApp } from "@/contexts/AppContext"
import { formatCurrency } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardPage() {
  const { invoices, isLoading } = useApp()
  
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.total, 0)
  const totalPaid = invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.total, 0)
  
  const pendingInvoices = invoices.filter(inv => inv.status === 'pending')
  const totalPending = pendingInvoices.reduce((sum, inv) => sum + inv.total, 0)
  
  const lateInvoices = invoices.filter(inv => inv.status === 'overdue')
  const totalLate = lateInvoices.reduce((sum, inv) => sum + inv.total, 0)

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full pb-10">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-5 w-96 max-w-full" />
        </div>
        
        <Skeleton className="h-[300px] w-full rounded-xl" />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Skeleton className="h-[140px] rounded-xl" />
          <Skeleton className="h-[140px] rounded-xl" />
          <Skeleton className="h-[140px] rounded-xl" />
          <Skeleton className="h-[140px] rounded-xl" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
          <Skeleton className="h-[400px] lg:col-span-5 rounded-xl" />
          <Skeleton className="h-[400px] lg:col-span-2 rounded-xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Tableau de bord</h1>
        <p className="text-slate-500">Bienvenue sur votre espace bloomFacture. Voici l'état de votre activité.</p>
      </div>

      {/* Recent Invoices Row */}
      <div 
        className="grid grid-cols-1 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700"
        style={{ animationFillMode: 'both', animationDelay: '0ms' }}
      >
        <RecentInvoices />
      </div>

      {/* Stats Row */}
      <div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700"
        style={{ animationFillMode: 'both', animationDelay: '150ms' }}
      >
        <StatCard
          title="Total Facturé"
          value={formatCurrency(totalInvoiced)}
          icon={FileText}
          trend="up"
          trendValue="+12.5% ce mois"
          iconBgClass="bg-sky-50"
          iconColorClass="text-sky-500"
        />
        <StatCard
          title="Total Encaissé"
          value={formatCurrency(totalPaid)}
          icon={CheckCircle2}
          trend="up"
          trendValue="+8.2% ce mois"
          iconBgClass="bg-emerald-50/80"
          iconColorClass="text-emerald-600"
        />
        <StatCard
          title="En Attente"
          value={formatCurrency(totalPending)}
          icon={Clock}
          description={`${pendingInvoices.length} facture(s) en cours`}
          iconBgClass="bg-amber-50/80"
          iconColorClass="text-amber-600"
        />
        <StatCard
          title="En Retard"
          value={formatCurrency(totalLate)}
          icon={AlertCircle}
          trend={lateInvoices.length > 0 ? "up" : "down"}
          trendValue={`${lateInvoices.length} facture(s)`}
          iconBgClass="bg-red-50/80"
          iconColorClass="text-red-600"
        />
      </div>

      {/* Charts & Actions Row */}
      <div 
        className="grid grid-cols-1 lg:grid-cols-7 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700" 
        style={{ animationFillMode: 'both', animationDelay: '300ms' }}
      >
        <RevenueChart />
        <QuickActions />
      </div>
    </div>
  )
}
