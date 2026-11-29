import Image from 'next/image';
import { ContactPill, LinkButton, LinkCard, Text } from '@ds/index';
import { routes } from '@config/routes';
import { SiteHeader } from '@site/index';
import { contact, telHref, home, publishedProfessions } from '@content/index';
import s from './HomeHero.module.css';

export function HomeHero() {
  const h = home.hero;
  return (
    <section aria-labelledby="hero-title" className={s.hero} data-theme="inverse">
      <Image src={h.image.src} alt={h.image.alt} fill priority sizes="100vw" quality={90} className={s.bg} />
      <div className={s.veil} aria-hidden="true" />
      <SiteHeader overlay />
      <p className={s.credit}>{h.image.credit}</p>
      <div className={s.content}>
        <div className={s.main}>
          <h1 id="hero-title" className={s.title}>
            <span className={s.strong}>{h.titleStrong}</span> <span className={s.light}>{h.titleLight}</span>
          </h1>
          <Text variant="intro" className={s.intro}>{h.intro}</Text>
          <div className={s.actions}>
            <LinkButton href={routes.quote()} variant="light">{h.cta}</LinkButton>
            <ContactPill href={telHref()} value={contact.phoneDisplay} label={h.callLabel} />
          </div>
        </div>
        <div className={s.side}>
          <p className={s.sideLabel}>{h.professionsLabel}</p>
          <ul className={s.cards}>
            {publishedProfessions().map((p) => (
              <li key={p.slug}><LinkCard href={routes.profession(p.slug)} title={p.shortName} meta={p.summary} image={p.image} /></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
