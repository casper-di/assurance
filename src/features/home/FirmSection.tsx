import Image from 'next/image';
import { ContactPill, Container, Reveal, Section, Text } from '@ds/index';
import { contact, telHref, home, legal } from '@content/index';
import s from './FirmSection.module.css';

export function FirmSection({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const f = home.firm;
  return (
    <Section spacing="lg" aria-labelledby="cabinet-titre">
      <Container className={s.grid}>
        <div className={s.media}>
          <Image src={f.image.src} alt={f.image.alt} fill sizes="(max-width: 1023px) 100vw, 50vw" className={s.img} />
          <div className={s.person}>
            <span className={s.portrait} role="img" aria-label="Portrait à fournir" />
            <div><p className={s.name}>{f.contactName}</p><p className={s.role}>{f.contactRole}</p></div>
            <ContactPill href={telHref()} value={contact.phoneDisplay} size="sm" surface="light" />
          </div>
        </div>
        <Reveal className={s.text}>
          <Text variant="label">{f.eyebrow}</Text>
          <Text as={headingLevel} id="cabinet-titre" variant="h2" className={s.title}>{f.title}</Text>
          <Text variant="lead" tone="muted" className={s.intro}>{f.intro}</Text>
          <dl className={s.stats}>
            {home.stats.slice(0, 3).map((st) => (
              <div key={st.label}><dt className="visually-hidden">{st.label}</dt><dd className={s.value}>{st.value}<span>{st.unit}</span></dd><dd className={s.cap}>{st.label}</dd></div>
            ))}
          </dl>
          <p className={s.partnersLabel}>{f.partnersLabel}</p>
          <ul className={s.partners}>
            {Array.from({ length: 4 }).map((_, i) => <li key={i}>[Logo partenaire, avec autorisation]</li>)}
          </ul>
          <p className={s.legal}>Statut : {legal.status} · ORIAS {legal.orias}</p>
        </Reveal>
      </Container>
    </Section>
  );
}
