import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FilePlus, UserPlus, FileSpreadsheet } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  return (
    <Card className="col-span-full lg:col-span-3 p-6 flex flex-col h-full border-slate-200/60 bg-white shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900 tracking-tight">Actions rapides</h3>
        <p className="text-sm text-slate-500 mt-1">Que souhaitez-vous faire aujourd'hui ?</p>
      </div>
      
      <div className="flex flex-col gap-3 flex-1 justify-center">
        <Button asChild size="lg" className="w-full justify-start gap-4 bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-all duration-200">
          <Link href="/invoices/new">
            <FilePlus className="h-5 w-5" />
            <span className="font-medium">Créer une facture</span>
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="w-full justify-start gap-4 border-slate-200 hover:bg-slate-50 text-slate-700 transition-all duration-200">
          <Link href="/clients?new=true">
            <UserPlus className="h-5 w-5 text-slate-400" />
            <span className="font-medium">Nouveau client</span>
          </Link>
        </Button>

      </div>
    </Card>
  )
}
