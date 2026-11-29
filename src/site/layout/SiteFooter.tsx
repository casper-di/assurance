import Link from 'next/link';
import { brand, contact, legal, footerNav, legalNav } from '@content/index';
import s from './SiteFooter.module.css';

/** Pied de page commun : navigation, coordonnées, mentions réglementaires, grand nom de marque. */
export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.top}>
        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className={s.title}>{col.title}</p>
            <ul>{col.items.map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}</ul>
          </nav>
        ))}
        <div>
          <p className={s.title}>Contact</p>
          <address className={s.address}>
            {contact.phoneDisplay}<br />{contact.email}<br />
            <span className={s.serif}>{contact.address.street}, {contact.address.postalCode} {contact.address.city}</span>
          </address>
        </div>
      </div>
      <div className={s.bottom}>
        <p className={s.mark} aria-hidden="true">{brand.name.toUpperCase()}</p>
        <div className={s.meta}>
          <p>{brand.legalName} · {legal.status} · ORIAS {legal.orias} (orias.fr) · Médiation : {legal.mediator}</p>
          <ul>{legalNav.map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}<li>Photos : Wikimedia Commons, CC0</li><li>© {new Date().getFullYear()}</li></ul>
        </div>
      </div>
    </footer>
  );
}
