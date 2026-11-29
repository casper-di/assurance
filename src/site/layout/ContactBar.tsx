import { ContactPill, LinkButton } from '@ds/index';
import { routes } from '@config/routes';
import { contact, telHref } from '@content/index';
import s from './ContactBar.module.css';

/** Barre de contact fixe, mobile uniquement : appeler + demander un devis. */
export function ContactBar() {
  return (
    <div className={s.bar}>
      <ContactPill href={telHref()} value="Appeler" label={contact.phoneDisplay} size="sm" surface="light" />
      <LinkButton href={routes.quote()} size="sm" icon="none" className={s.cta}>Demander un devis</LinkButton>
    </div>
  );
}
