"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "./useReducedMotion";

const HERO =
  "nav.crumbs, h1, .lead, .t-lead, h1 ~ p, .acts, .facts, .topics, .chooser, .ways, .card, .fcard, form, .form-card, .nums, .diag";
const SECTION =
  "h2, .t-lead, .lead, .grp, .zrow, .plan, article, .card, .band, .stage, .pic, form, .spec, .ctab, .panel, .study, ol > li, .cols > *, .g12 > *, details";

const visible = (el: HTMLElement) => el.offsetParent !== null;

/** Garde les éléments les plus hauts de la sélection (pas un élément et son parent). */
function pickTop(section: HTMLElement, selector: string, max: number) {
  const found = Array.from(section.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => visible(el) && !el.closest("header"),
  );
  return found.filter((el) => !found.some((o) => o !== el && o.contains(el))).slice(0, max);
}

/**
 * Entrée du haut de page (titre ligne par ligne, puis texte et photo),
 * puis une seule apparition par bloc au défilement. Rien ne bouge si
 * la personne a réduit les animations.
 */
export function useReveal(rootSelector = ".e") {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = document.querySelector<HTMLElement>(rootSelector) ?? document.body;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("section")).filter(
      (s) => !s.parentElement?.closest("section") && visible(s),
    );
    const [hero, ...rest] = sections;
    let frame = 0;
    if (hero) {
      const img = hero.querySelector<HTMLElement>(":scope > img, .pic img, .ph img");
      img?.classList.add("a-img");
      const els = pickTop(hero, HERO, 9);
      els.forEach((el, i) => {
        el.classList.add(el.tagName === "H1" ? "a-line" : "a-in");
        el.style.setProperty("--d", `${120 + i * 70}ms`);
      });
      frame = requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          img?.classList.add("on");
          els.forEach((el) => el.classList.add("on"));
        }),
      );
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries)
          if (en.isIntersecting) {
            en.target.classList.add("on");
            io.unobserve(en.target);
          }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    for (const sec of rest) {
      if (sec.closest("footer")) continue;
      pickTop(sec, SECTION, 14).forEach((el, i) => {
        el.classList.add("a-in");
        el.style.setProperty("--d", `${Math.min(i, 5) * 60}ms`);
        io.observe(el);
      });
    }
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [rootSelector]);
}
