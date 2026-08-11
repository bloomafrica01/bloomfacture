import React from 'react'
import { Bell } from 'lucide-react'

export default function NotificationsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full animate-in fade-in duration-500 pb-10">
      <div>
        <h1 className="text-3xl font-bold font-serif italic text-slate-900">Notifications</h1>
        <p className="text-slate-500 mt-1">Gérez vos alertes et messages récents.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/60 p-10 flex flex-col items-center justify-center text-center shadow-sm">
        <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center mb-4 text-sky-500">
          <Bell className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucune nouvelle notification</h3>
        <p className="text-slate-500 max-w-sm">
          Vous n'avez aucun nouveau message ou alerte pour le moment. Nous vous tiendrons au courant dès qu'il y aura du nouveau.
        </p>
      </div>
    </div>
  )
}
