import { Container, Section, Text } from '@ds/index';
import { contact, telHref, home } from '@content/index';
import { LeadForm } from './LeadForm';
import s from './LeadSection.module.css';

/** Bloc de conversion : panneau action (texte + téléphone) et formulaire. */
export function LeadSection({ defaultGuarantee, source, headingLevel = 'h2' }: { defaultGuarantee?: string; source: string; headingLevel?: 'h1' | 'h2' }) {
  const l = home.lead;
  return (
    <Section spacing="sm" id="demande" aria-labelledby="demande-titre">
      <Container className={s.grid}>
        <div className={s.panel} data-theme="inverse">
          <div>
            <p className={s.eyebrow}>{l.eyebrow}</p>
            <Text as={headingLevel} id="demande-titre" variant="h2" className={s.title}>{l.title}</Text>
            <Text variant="lead" className={s.intro}>{l.intro}</Text>
          </div>
          <div>
            <ul className={s.notes}>{l.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            <a href={telHref()} className={s.phone}>
              <span className={s.phoneText}><span className={s.phoneLabel}>{l.callLabel}</span><span className={s.phoneValue}>{contact.phoneDisplay}</span></span>
              <span className={s.phoneIcon} aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M5 3.5h4l1.8 4.6-2.4 1.5a11 11 0 0 0 6 6l1.5-2.4 4.6 1.8v4a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" /></svg></span>
            </a>
            <p className={s.hours}>{contact.hours}</p>
          </div>
        </div>
        <LeadForm defaultGuarantee={defaultGuarantee} source={source} />
      </Container>
    </Section>
  );
}
