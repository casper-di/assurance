import Link from 'next/link';
import { ContactPill, LinkButton } from '@ds/index';
import { routes } from '@config/routes';
import { brand, contact, telHref, mainNav } from '@content/index';
import { MobileMenu } from './MobileMenu';
import s from './SiteHeader.module.css';

/** En-tête commun. `overlay` : posé sur une photo (bandeau vitré, texte blanc). */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  return (
    <header className={`${s.header} ${overlay ? s.overlay : s.solid}`} data-theme={overlay ? 'inverse' : undefined}>
      <Link href={routes.home()} className={s.brand}>{brand.name}</Link>
      <nav aria-label="Navigation principale" className={s.nav}>
        <ul>{mainNav.map((i) => <li key={i.href}><Link href={i.href} className={s.link}>{i.label}</Link></li>)}</ul>
      </nav>
      <div className={s.actions}>
        <ContactPill href={telHref()} value={contact.phoneDisplay} label="Appeler le cabinet" size="sm" surface={overlay ? 'dark' : 'light'} className={s.call} />
        <LinkButton href={routes.quote()} variant={overlay ? 'light' : 'primary'} size="sm" icon="none" className={s.cta}>Demander un devis</LinkButton>
        <MobileMenu />
      </div>
    </header>
  );
}
