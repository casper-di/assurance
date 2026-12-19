"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { brand } from "@/common/content/brand";
import { ctaNav, isActive, mainNav } from "@/common/content/navigation";
import { routes } from "@/common/config/routes";
import { Icon } from "@/common/ui/Icon";

/** En-tête des pages intérieures : logo, menu, appel, demande de devis, menu mobile. */
export function Header() {
  // L'export statique ajoute une barre finale aux adresses.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const menu = useRef<HTMLDetailsElement>(null);

  // Le menu mobile se referme à chaque changement de page et avec Échap.
  useEffect(() => {
    menu.current?.removeAttribute("open");
  }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && menu.current?.removeAttribute("open");
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const current = (href: string) => (pathname === href ? { "aria-current": "page" as const } : {});

  return (
    <header className="hdr">
      <Link className="logo" href={routes.accueil}>
        {brand.name}
      </Link>
      <nav
        aria-label="Navigation principale"
        style={{ flex: "1 1 auto", display: "flex", justifyContent: "center", gap: "32px" }}
      >
        {mainNav.map((item) => (
          <Link
            key={item.href}
            className={isActive(item.href, pathname) ? "navlink is-active" : "navlink"}
            href={item.href}
            {...current(item.href)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <a className="call-a sm light" href={brand.phone.href} aria-label={`Appeler le cabinet : ${brand.phone.display}`}>
        <span className="disk">
          <Icon name="phone" />
        </span>
        <span className="v">{brand.phone.display}</span>
      </a>
      <Link className="btn btn-primary btn-s" href={ctaNav.href} {...current(ctaNav.href)}>
        {ctaNav.label}
      </Link>
      <details className="navm" ref={menu}>
        <summary>Menu</summary>
        <nav aria-label="Menu" className="navm-p">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} {...current(item.href)}>
              {item.label}
            </Link>
          ))}
          <Link className="navm-cta" href={ctaNav.href}>
            {ctaNav.label}
          </Link>
        </nav>
      </details>
    </header>
  );
}
