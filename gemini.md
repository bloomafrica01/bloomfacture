# Documentation Bloom Facture B1 - AI Context

Ce fichier sert de point de repère et de contexte global pour tout modèle d'intelligence artificielle (IA) intervenant sur le projet **Bloom Facture B1**. Il résume l'état actuel de l'application, l'architecture technique, les choix de conception et les consignes à respecter.

---

## 1. Description du projet
**Bloom Facture B1** est une application web de création et de gestion de factures en ligne. Elle est conçue pour offrir une expérience utilisateur "premium" et cinématographique : design épuré, animations fluides, typographie soignée et interactions magnétiques. 

Le but n'est pas seulement de faire un outil fonctionnel, mais d'offrir une interface vitrine haut de gamme qui se distingue des templates génériques.

## 2. Fonctionnalités implémentées (État actuel)
- **Tableau de bord (Dashboard)** : Vue globale avec statistiques (Revenus, Factures en attente, etc.), un graphique des revenus (`Recharts`) et la liste des 5 factures récentes.
- **Gestion des factures (CRUD)** :
  - Liste complète des factures avec recherche et filtres de statut.
  - Création/Édition de factures via un formulaire interactif (`react-hook-form` + `zod`). Les calculs de sous-total, TVA, et total se font en temps réel (avec une gestion robuste des entrées vides pour éviter les erreurs `NaN`).
  - Vue détaillée (Preview) d'une facture.
- **Changement d'état rapide** : Possibilité de modifier le statut d'une facture (Brouillon, En attente, Envoyée, Payée) directement depuis les menus déroulants (dropdown) dans les listes ou via des boutons d'action rapide sur la page de détail.
- **Gestion de l'état** : L'application utilise actuellement un Context React (`AppContext.tsx`) pour gérer l'état global des factures de manière locale. (Note : Des dépendances Supabase sont présentes pour une future intégration backend).

## 3. Technologies utilisées (Stack Technique)
- **Framework Core** : Next.js 16 (App Router) & React 19
- **Styling** : Tailwind CSS v4
- **Composants UI & Accessibilité** : Radix UI (`@radix-ui/react-*`), Lucide React (Icônes)
- **Formulaires & Validation** : `react-hook-form`, `@hookform/resolvers`, `zod`
- **Graphiques** : `recharts`
- **Langage** : TypeScript

## 4. Structure des dossiers principale (`src/`)
- `app/` : Routes de l'application (Next.js App Router).
  - `(dashboard)/` : Layout principal contenant le tableau de bord et les vues factures (`/invoices`, `/invoices/[id]`, `/invoices/new`).
- `components/` : Composants réutilisables.
  - `dashboard/` : Composants du tableau de bord (StatCard, RevenueChart, RecentInvoices).
  - `forms/` : Formulaire de création (`InvoiceForm.tsx`) et vue de la facture (`InvoicePreview.tsx`).
  - `ui/` : Composants génériques (Boutons, Badges, Tableaux, Modal, etc.).
- `contexts/` : Gestion de l'état global (`AppContext.tsx`).
- `lib/` : Utilitaires (`utils.ts` pour le formatage de devises/dates) et constantes (`constants.ts` pour les statuts de factures).

## 5. Décisions de Design et Design System
Le projet suit strictement le **Bloom Facture Design System** :
- **Couleurs** :
  - Primaire (Bloom Facture Blue) : `sky-500` (hover: `sky-600`, background: `sky-50`).
  - Neutres : `slate-900` (textes principaux), `slate-500` (secondaires), `slate-100`/`200` (bordures/fonds).
  - Sémantiques : `emerald` (Payé/Succès), `amber` (En attente), `red` (En retard/Danger).
- **Typographie** :
  - Titres de page : `font-serif italic` (pour la touche élégante et cinématographique).
  - Données / Nombres : `font-mono font-medium` (montants, badges, numéros de factures).
  - Reste de l'UI : sans-serif standard.
- **Interactions et UI** :
  - Les éléments interactifs (boutons, cartes) doivent avoir un feedback visuel : `transition-all duration-300`, léger scale `hover:scale-[1.02]`, ou translation `hover:-translate-y-1`.
  - Ombres douces, bords arrondis (`rounded-xl`, `rounded-full` pour les badges).
  - Animations d'entrée pour les pages : `animate-in fade-in slide-in-from-bottom-8 duration-700` avec des délais d'apparition en cascade (stagger).

## 6. Instructions pour les futurs modèles IA
Si tu es une IA reprenant ce projet, voici les règles CRITIQUES à suivre :
1. **Respect absolu de l'esthétique** : Ne jamais utiliser des couleurs génériques pour les actions primaires. Utilise toujours le bleu Bloom (`sky-500`). Conserve les effets de flou (backdrop-blur), les ombres douces et les animations de chargement.
2. **Robustesse des calculs financiers** : Lors de la modification du formulaire de facturation, assure-toi que les inputs numériques gèrent correctement les chaînes vides (`""`) sans produire de `NaN` ou bloquer le formulaire sur `0`. (Réf: le correctif du `parseFloat` dans `InvoiceForm.tsx`).
3. **Composants Modulaires** : Utilise les composants de la bibliothèque `src/components/ui` avant d'en créer de nouveaux. Conserve l'usage de Radix UI pour l'accessibilité.
4. **Devises et Formatage** : Tous les montants doivent être formatés à l'aide de la fonction `formatCurrency` présente dans `src/lib/utils.ts` (actuellement en FCFA).
5. **Comportement au clic** : Les changements d'état (ex: "Marquer comme payé") doivent être simples pour l'utilisateur, souvent en un clic via un bouton intelligent ou un dropdown.

> L'objectif est de toujours privilégier l'expérience utilisateur et l'effet "Waouh" tout en gardant un code propre et structuré.
