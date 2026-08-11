export type InvoiceStatus = 'draft' | 'pending' | 'sent' | 'paid' | 'overdue';

export interface Company {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  logoUrl: string | null;
  taxId: string | null;
  invoicePrefix: string;
  nextInvoiceNumber: number;
  currency: string;
  taxRate: number;
}

export interface Client {
  id: string;
  companyId: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  country: string;
  notes: string | null;
  totalInvoiced: number;
  totalPaid: number;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  sortOrder: number;
}

export interface Invoice {
  id: string;
  companyId: string;
  clientId: string;
  client?: Client;
  invoiceNumber: string;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  notes: string | null;
  paymentDate: string | null;
  items?: InvoiceItem[];
  createdAt: string;
}
