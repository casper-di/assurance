'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Icon, LinkButton, Modal, ContactPill } from '@ds/index';
import { routes } from '@config/routes';
import { contact, telHref, mainNav } from '@content/index';
import s from './MobileMenu.module.css';

/** Menu mobile plein écran (dialog). */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={s.trigger} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open}>
        <Icon name="menu" size={18} /> Menu
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Menu" placement="full">
        <nav aria-label="Navigation mobile">
          <ul className={s.list}>
            {mainNav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className={s.item} onClick={() => setOpen(false)}>{i.label}</Link>
                {i.children && <ul className={s.sub}>{i.children.map((c) => <li key={c.href}><Link href={c.href} onClick={() => setOpen(false)}>{c.label}</Link></li>)}</ul>}
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.actions}>
          <LinkButton href={routes.quote()} block onClick={() => setOpen(false)}>Demander un devis</LinkButton>
          <ContactPill href={telHref()} value={contact.phoneDisplay} label="Appeler le cabinet" surface="light" block />
        </div>
      </Modal>
    </>
  );
}
