"use client"
import Link from "next/link"
import { logout } from "@/app/auth/actions"
import { usePathname } from "next/navigation"
import { LayoutDashboard, FileText, Users, Settings, LogOut, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Tableau de bord", href: "/dashboard", icon: LayoutDashboard },
  { name: "Factures", href: "/invoices", icon: FileText },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Aide et Support", href: "/support", icon: HelpCircle },
  { name: "Paramètres", href: "/settings", icon: Settings },
]

export function Sidebar({ isOpen, setIsOpen }: { isOpen?: boolean, setIsOpen?: (v: boolean) => void }) {
  const pathname = usePathname()

  return (
    <>
      {/* Overlay pour tablette */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 xl:hidden"
          onClick={() => setIsOpen?.(false)}
        />
      )}
      
      <div className={cn(
        "fixed inset-y-0 left-0 z-30 w-64 flex-col bg-white border-r text-slate-600 shadow-sm transition-transform duration-300 ease-in-out print:hidden",
        "xl:static xl:translate-x-0 xl:flex", 
        isOpen ? "translate-x-0" : "-translate-x-full",
        "hidden md:flex"
      )}>
        <div className="flex h-16 items-center px-6 border-b border-slate-100 shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-slate-900">
            <div className="h-8 w-8 rounded-lg bg-sky-500 flex items-center justify-center">
              <span className="text-white text-lg leading-none">b</span>
            </div>
            bloomFacture
          </Link>
        </div>
        
        <div className="flex-1 py-6 flex flex-col gap-1 px-3 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen?.(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-sky-50 text-sky-600 font-semibold shadow-sm" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("h-5 w-5 transition-colors", isActive ? "text-sky-500" : "text-slate-400 group-hover:text-slate-600")} />
                {item.name}
              </Link>
            )
          })}
        </div>
        
        <div className="p-4 border-t border-slate-100 shrink-0">
          <form action={logout}>
            <button type="submit" className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900">
              <LogOut className="h-5 w-5" />
              Déconnexion
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
