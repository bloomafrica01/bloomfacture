import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | React.ReactNode
  icon: LucideIcon
  description?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  iconColorClass?: string
  iconBgClass?: string
}

export function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  description, 
  trend, 
  trendValue,
  iconColorClass = "text-sky-500",
  iconBgClass = "bg-sky-50"
}: StatCardProps) {
  return (
    <Card className="p-5 transition-all duration-300 hover:shadow-md border border-slate-200/60 bg-white/50 backdrop-blur-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] font-medium text-slate-500 uppercase tracking-wider">{title}</p>
          <h3 className="mt-2 text-xl font-bold font-mono tracking-tight text-slate-900">{value}</h3>
        </div>
        <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm border border-white", iconBgClass)}>
          <Icon className={cn("h-5 w-5", iconColorClass)} />
        </div>
      </div>
      
      {(trendValue || description) && (
        <div className="mt-4 flex items-center text-xs">
          {trendValue && (
            <span className={cn(
              "font-medium mr-2 px-1.5 py-0.5 rounded-full",
              trend === 'up' ? "bg-emerald-100 text-emerald-700" : trend === 'down' ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-700"
            )}>
              {trend === 'up' ? '↑' : trend === 'down' ? '↓' : ''} {trendValue}
            </span>
          )}
          {description && <span className="text-slate-400 truncate">{description}</span>}
        </div>
      )}
    </Card>
  )
}
