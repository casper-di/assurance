'use client';

import { useSearchParams } from 'next/navigation';
import { publishedGuarantees } from '@content/index';
import { LeadForm } from './LeadForm';

/** Préremplit la garantie demandée sans rendre la page dynamique côté serveur. */
export function QuoteLeadForm() {
  const garantie = useSearchParams().get('garantie') ?? '';
  const defaultGuarantee = publishedGuarantees().some((g) => g.slug === garantie) ? garantie : '';
  return <LeadForm defaultGuarantee={defaultGuarantee} source="demande-de-devis" />;
}
