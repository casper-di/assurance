'use client';
import { useRef, useState, type FocusEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { Alert, Button, Checkbox, Input, Select, Textarea, useToast } from '@ds/index';
import { routes } from '@config/routes';
import { contact, telHref, publishedGuarantees } from '@content/index';
import { validateLead, isValid, type LeadErrors, type LeadInput } from '@lib/validation/lead';
import { track } from '@lib/analytics/track';
import s from './LeadForm.module.css';

const PROFILE_OPTIONS = [
  { value: 'promoteur', label: 'Promoteur immobilier' }, { value: 'marchand-de-biens', label: 'Marchand de biens' },
  { value: 'maitre-ouvrage', label: "Maître d'ouvrage" }, { value: 'lotisseur', label: 'Lotisseur' },
  { value: 'amo', label: "Assistant à maîtrise d'ouvrage" }, { value: 'autre', label: 'Autre' },
];
const LABELS: Partial<Record<keyof LeadInput, string>> = { name: 'Nom', company: 'Société', email: 'E-mail', phone: 'Téléphone', profile: 'Activité', message: 'Message', consent: 'Accord' };

type Status = 'idle' | 'sending' | 'success' | 'network' | 'server' | 'rate' | 'unavailable';

/**
 * Formulaire de demande de devis.
 * - validation à la sortie de chaque champ, puis à l'envoi (même schéma que l'API) ;
 * - résumé des erreurs cliquable, focus sur le premier champ en erreur ;
 * - succès : message + notification, le formulaire est vidé et reste affiché pour une nouvelle demande ;
 * - erreurs serveur, réseau, délai dépassé et limite d'envoi gérées séparément ; double envoi bloqué.
 */
export function LeadForm({ defaultGuarantee = '', source = '' }: { defaultGuarantee?: string; source?: string }) {
  const [errors, setErrors] = useState<LeadErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<Status>('idle');
  const [sentCount, setSentCount] = useState(0);
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const pointerDown = useRef(false);
  const toast = useToast();

  const read = (f: HTMLFormElement): LeadInput => {
    const d = new FormData(f);
    return {
      name: String(d.get('name') ?? ''), company: String(d.get('company') ?? ''), email: String(d.get('email') ?? ''),
      phone: String(d.get('phone') ?? ''), profile: String(d.get('profile') ?? '') as LeadInput['profile'],
      guarantee: String(d.get('guarantee') ?? ''), message: String(d.get('message') ?? ''), consent: d.get('consent') === 'on',
      website: String(d.get('website') ?? ''), source,
    };
  };

  // Revalide les champs déjà visités. Si le pointeur est enfoncé (clic en cours sur un autre champ),
  // on attend qu'il soit relâché : l'apparition d'un message ne doit pas déplacer la cible du clic.
  const revalidate = (next: Set<string>, onlyClear = false) => {
    if (!formRef.current) return;
    const all = validateLead(read(formRef.current));
    setErrors((prev) => {
      const keys = onlyClear ? Object.keys(prev) : [...next];
      return Object.fromEntries(keys.filter((k) => all[k as keyof LeadInput]).map((k) => [k, all[k as keyof LeadInput]])) as LeadErrors;
    });
  };
  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    const name = (e.target as unknown as HTMLInputElement).name;
    if (!name || name === 'website') return;
    const next = new Set(touched).add(name);
    setTouched(next);
    if (pointerDown.current) document.addEventListener('pointerup', () => setTimeout(() => revalidate(next), 0), { once: true });
    else revalidate(next);
  };
  // Pendant la saisie : on retire un message dès que le champ devient valide, sans en ajouter.
  const onChange = () => { if (Object.keys(errors).length) revalidate(touched, true); };

  const focusFirst = (errs: LeadErrors) => {
    const first = Object.keys(errs)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const data = read(form);
    const errs = validateLead(data);
    setErrors(errs);
    setTouched(new Set(Object.keys(data)));
    setAttempted(true);
    if (!isValid(errs)) {
      setStatus('idle');
      track({ name: 'lead_error', fields: Object.keys(errs).join(',') });
      focusFirst(errs);
      return;
    }
    // GitHub Pages est un hébergement statique : l'API Next.js locale n'y existe pas.
    // Un service de formulaires ou une API déployée séparément peut être fourni ici.
    const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
    if (!endpoint) {
      setStatus('unavailable');
      return;
    }
    setStatus('sending');
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: ctrl.signal });
      if (res.status === 422) {
        const body = await res.json().catch(() => ({}));
        const serverErrs = (body.errors ?? {}) as LeadErrors;
        setErrors(serverErrs); setStatus('idle'); focusFirst(serverErrs); return;
      }
      if (res.status === 429) { setStatus('rate'); return; }
      if (!res.ok) { setStatus('server'); return; }
      form.reset();
      setErrors({}); setTouched(new Set()); setAttempted(false);
      setStatus('success'); setSentCount((n) => n + 1);
      toast({ tone: 'success', title: 'Demande envoyée', text: 'Votre interlocuteur vous recontacte.' });
      track({ name: 'lead_submitted', profile: data.profile, guarantee: data.guarantee || 'inconnue', source });
    } catch {
      setStatus('network');
    } finally {
      window.clearTimeout(timer);
    }
  }

  const errList = Object.entries(errors) as [keyof LeadInput, string][];
  const call = <a href={telHref()}>{contact.phoneDisplay}</a>;

  return (
    <form ref={formRef} className={s.form} onSubmit={onSubmit} onBlur={onBlur} onChange={onChange}
      onPointerDown={() => { pointerDown.current = true; document.addEventListener('pointerup', () => { pointerDown.current = false; }, { once: true }); }} noValidate aria-labelledby="form-titre" aria-describedby="form-aide">
      <div>
        <h3 id="form-titre" className={s.title}>Votre demande</h3>
        <p id="form-aide" className={s.help}>Les champs marqués « obligatoire » sont nécessaires pour vous recontacter.</p>
      </div>

      {status === 'success' && (
        <Alert key={sentCount} tone="success" title="Demande envoyée, merci." autoFocus onClose={() => setStatus('idle')}>
          Votre interlocuteur vous recontacte pour préciser la demande. [Délai à confirmer] Vous pouvez envoyer une autre demande ci-dessous.
        </Alert>
      )}
      {errList.length > 0 && status !== 'success' && attempted && (
        <Alert tone="error" title={errList.length === 1 ? 'Un champ est à corriger' : `${errList.length} champs sont à corriger`}>
          <ul>{errList.map(([k, msg]) => <li key={k}><a href={`#${k}`}>{LABELS[k] ?? k}</a> : {msg}</li>)}</ul>
        </Alert>
      )}
      {status === 'network' && <Alert tone="warning" title="La connexion a échoué" autoFocus>Vérifiez votre connexion puis renvoyez la demande : vos réponses sont conservées. Vous pouvez aussi appeler le {call}.</Alert>}
      {status === 'server' && <Alert tone="error" title="La demande n'a pas pu être enregistrée" autoFocus>Réessayez dans un instant ; vos réponses sont conservées. En cas d'urgence, appelez le {call}.</Alert>}
      {status === 'rate' && <Alert tone="info" title="Plusieurs demandes viennent d'être envoyées" autoFocus>Patientez une minute avant d'en envoyer une nouvelle, ou appelez le {call}.</Alert>}
      {status === 'unavailable' && <Alert tone="info" title="L'envoi en ligne n'est pas encore configuré" autoFocus>Appelez le {call} ou utilisez l'adresse e-mail indiquée sur la page contact.</Alert>}

      <fieldset className={s.grid} disabled={status === 'sending'}>
        <legend className="visually-hidden">Coordonnées et opération</legend>
        <Input id="name" label="Nom" required autoComplete="name" error={errors.name} />
        <Input id="company" label="Société" required autoComplete="organization" error={errors.company} />
        <Input id="email" label="E-mail professionnel" type="email" required autoComplete="email" inputMode="email" error={errors.email} />
        <Input id="phone" label="Téléphone" type="tel" required autoComplete="tel" inputMode="tel" error={errors.phone} />
        <Select id="profile" label="Vous êtes" required placeholder="Choisir" options={PROFILE_OPTIONS} error={errors.profile} />
        <Select id="guarantee" label="Garantie recherchée" defaultValue={defaultGuarantee}
          options={[{ value: '', label: 'Je ne sais pas encore' }, { value: 'plusieurs', label: 'Plusieurs garanties' }, ...publishedGuarantees().map((g) => ({ value: g.slug, label: `${g.code} — ${g.name}` }))]} />
        <Textarea id="message" label="Votre opération en quelques mots" rows={3} maxLength={2000} placeholder="Type d'opération, localisation, calendrier, budget estimé" error={errors.message} className={s.full} />
        <div className={s.full}>
          <Checkbox id="consent" error={errors.consent}>
            J&apos;accepte que mes données soient utilisées pour traiter ma demande. Voir la <Link href={routes.privacy()}>politique de confidentialité</Link>. [Mention RGPD complète à fournir]
          </Checkbox>
        </div>
        <div className={s.hp} aria-hidden="true"><label htmlFor="website">Site web</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      </fieldset>
      <div className={s.footer}>
        <p className={s.help}>Sous réserve d&apos;étude et d&apos;acceptation par les partenaires concernés.</p>
        <Button type="submit" loading={status === 'sending'}>{status === 'sending' ? 'Envoi en cours' : 'Envoyer ma demande'}</Button>
      </div>
    </form>
  );
}
