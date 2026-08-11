"use client"
import Link from "next/link"
import { Bell, Search, User, Menu, LogOut, CheckCircle2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { MobileNav } from "./MobileNav"
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { logout } from "@/app/auth/actions"

export function Header({ onToggleSidebar }: { onToggleSidebar?: () => void }) {
  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white px-4 md:px-6 shadow-sm shrink-0 print:hidden">
        <div className="flex items-center gap-2">
          <MobileNav />
          
          <button 
            onClick={onToggleSidebar}
            className="hidden md:flex xl:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/dashboard" className="flex md:hidden items-center gap-2 font-bold text-lg text-slate-900 ml-2">
            <div className="h-7 w-7 rounded-lg bg-sky-500 flex items-center justify-center">
              <span className="text-white text-base leading-none">b</span>
            </div>
            bloomFacture
          </Link>
          <div className="hidden md:flex relative w-64 lg:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="Rechercher une facture..." 
              className="pl-9 bg-slate-50 border-transparent focus-visible:bg-white"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors hidden sm:block focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-sky-500"></span>
              </button>
            </DropdownMenu.Trigger>
            
            <DropdownMenu.Portal>
              <DropdownMenu.Content className="z-50 min-w-[320px] bg-white rounded-xl shadow-lg border border-slate-200 p-2 animate-in fade-in zoom-in-95 duration-200 mt-2 mr-4">
                <DropdownMenu.Label className="px-3 py-2 text-sm font-semibold text-slate-900 border-b border-slate-100">
                  Notifications
                </DropdownMenu.Label>
                <div className="py-2">
                  <div className="px-3 py-3 rounded-lg hover:bg-slate-50 transition-colors flex gap-3 cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-900 font-medium">Facture payée</p>
                      <p className="text-xs text-slate-500 mt-0.5">La facture F-001 a été réglée.</p>
                    </div>
                  </div>
                </div>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2">
                <User className="h-4 w-4" />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content className="z-50 min-w-[200px] bg-white rounded-xl shadow-lg border border-slate-200 p-1 animate-in fade-in zoom-in-95 duration-200 mt-2 mr-4">
                <DropdownMenu.Label className="px-2 py-2 text-sm font-medium text-slate-900 border-b border-slate-100 mb-1">
                  Mon Compte
                </DropdownMenu.Label>
                <DropdownMenu.Item className="px-2 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-md cursor-pointer outline-none transition-colors" asChild>
                  <Link href="/settings" className="flex w-full">Paramètres</Link>
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="h-px bg-slate-100 my-1" />
                <form action={logout} className="w-full">
                  <DropdownMenu.Item asChild>
                    <button 
                      type="submit"
                      className="px-2 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md cursor-pointer outline-none transition-colors flex items-center w-full gap-2" 
                    >
                      <LogOut className="w-4 h-4" />
                      Déconnexion
                    </button>
                  </DropdownMenu.Item>
                </form>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

        </div>
      </header>
    </>
  )
}
