export const TVA_RATE = 18.00;
export const DEFAULT_CURRENCY = 'FCFA';

export const INVOICE_STATUSES = {
  draft: { label: 'Brouillon', bg: 'bg-slate-100', text: 'text-slate-700', dot: 'bg-slate-500' },
  pending: { label: 'En attente', bg: 'bg-sky-100', text: 'text-sky-700', dot: 'bg-sky-500' },
  sent: { label: 'Envoyée', bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500' },
  paid: { label: 'Payée', bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  overdue: { label: 'En retard', bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' },
} as const;
