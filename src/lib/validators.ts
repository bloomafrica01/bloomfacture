import { z } from "zod";

export const invoiceItemSchema = z.object({
  id: z.string().optional(),
  description: z.string().min(1, "La description est requise"),
  quantity: z.coerce.number().min(0.01, "La quantité doit être supérieure à 0"),
  unitPrice: z.coerce.number().min(0, "Le prix unitaire doit être positif"),
  total: z.coerce.number(),
  sortOrder: z.coerce.number(),
});

export const invoiceSchema = z.object({
  clientId: z.string().min(1, "Un client doit être sélectionné"),
  issueDate: z.string().min(1, "La date d'émission est requise"),
  dueDate: z.string().min(1, "La date d'échéance est requise"),
  notes: z.string().nullable().optional(),
  taxRate: z.coerce.number().min(0, "Le taux de TVA doit être positif"),
  items: z.array(invoiceItemSchema).min(1, "La facture doit contenir au moins une ligne"),
});

export const clientSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  email: z.string().email("L'email est invalide").optional().or(z.literal('')),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().min(1, "Le pays est requis"),
  notes: z.string().optional(),
});
