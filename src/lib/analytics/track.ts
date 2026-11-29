/** Mesure d'audience neutre : pousse des évènements dans dataLayer s'il existe (GTM, après consentement). */
export type AnalyticsEvent =
  | { name: 'lead_submitted'; profile: string; guarantee: string; source: string }
  | { name: 'lead_error'; fields: string }
  | { name: 'contact_click'; channel: 'phone' | 'email'; location: string }
  | { name: 'guarantee_selected'; code: string };

declare global { interface Window { dataLayer?: Record<string, unknown>[] } }

export function track(event: AnalyticsEvent): void {
  if (typeof window === 'undefined') return;
  const { name, ...params } = event;
  window.dataLayer?.push({ event: name, ...params });
}
