"use client"
import { Card } from "@/components/ui/card"
import { useApp } from "@/contexts/AppContext"
import { formatCurrency } from "@/lib/utils"
import { Target, TrendingUp, Award } from "lucide-react"

export function RevenueChart() {
  const { invoices, monthlyGoal } = useApp()
  
  // Calculate this month's revenue (all non-draft/cancelled to be optimistic)
  const d = new Date()
  const currentMonthInvoices = invoices.filter(inv => {
    if (inv.status === 'draft' || inv.status === 'cancelled') return false
    const invDate = new Date(inv.issueDate)
    return invDate.getMonth() === d.getMonth() && invDate.getFullYear() === d.getFullYear()
  })
  
  const currentRevenue = currentMonthInvoices.reduce((sum, inv) => sum + inv.total, 0)
  
  // Optimistic goal from settings
  const percentage = Math.min(Math.round((currentRevenue / monthlyGoal) * 100), 100);
  
  return (
    <Card className="col-span-full lg:col-span-4 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-slate-200/60 bg-white/50 backdrop-blur-sm flex flex-col justify-between">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Target className="w-5 h-5 text-sky-500" />
            Objectif du mois
          </h3>
          <p className="text-sm text-slate-500 mt-1">En route vers un mois exceptionnel !</p>
        </div>
        <div className="p-3 bg-sky-50 rounded-full">
          <Award className="w-6 h-6 text-sky-500" />
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center py-6">
        <div className="flex justify-between items-end mb-3">
          <div>
            <p className="text-4xl font-bold text-slate-900 font-mono tracking-tight">{formatCurrency(currentRevenue)}</p>
            <p className="text-sm font-medium text-slate-500 mt-1 flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              Généré ce mois-ci
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-400 font-medium mb-1">Objectif</p>
            <p className="text-lg font-bold text-slate-700 font-mono">{formatCurrency(monthlyGoal)}</p>
          </div>
        </div>
        
        <div className="relative w-full h-4 bg-slate-100 rounded-full overflow-hidden shadow-inner">
          <div 
            className="absolute top-0 left-0 h-full bg-sky-500 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-right text-sm font-bold text-sky-600 mt-2">{percentage}% atteint</p>
      </div>
    </Card>
  )
}
