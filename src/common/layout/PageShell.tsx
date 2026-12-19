import type { ReactNode } from "react";
import { Footer, type FooterProps } from "./Footer";
import { Header } from "./Header";
import { PageAnimations } from "./PageAnimations";

type Props = {
  /** Classe de thème de la page (couleurs propres), par exemple "pg-contact". */
  theme: string;
  /** Type de page, repris par les styles (service, product…). */
  type?: string;
  /** L'accueil pose son propre en-tête sur la photo du haut. */
  header?: boolean;
  children: ReactNode;
} & FooterProps;

/** Structure commune à toutes les pages : en-tête, contenu, pied de page, animations. */
export function PageShell({ theme, type = "service", header = true, children, ...footer }: Props) {
  return (
    <div className={`e ${theme}`} data-type={type}>
      {header && <Header />}
      <main id="contenu">{children}</main>
      <Footer {...footer} />
      <PageAnimations />
    </div>
  );
}
