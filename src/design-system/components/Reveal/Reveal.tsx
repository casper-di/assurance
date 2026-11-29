'use client';
import { useEffect, useRef, type ReactNode, type ElementType } from 'react';

/**
 * Apparition douce au défilement, sans impact SEO ni accessibilité :
 * - le contenu est rendu côté serveur et reste visible sans JavaScript (aucun opacity:0 dans le CSS) ;
 * - l'animation (Web Animations API, transform + opacity) ne joue qu'une fois, quand l'élément entre à l'écran
 *   après le chargement — jamais pour ce qui est déjà visible au-dessus de la ligne de flottaison ;
 * - désactivée si l'utilisateur a demandé de réduire les animations.
 */
export function Reveal({ children, as: Tag = 'div', delay = 0, className }: { children: ReactNode; as?: ElementType; delay?: number; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // déjà visible : on ne touche à rien
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.animate([{ opacity: 0.001, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
        { duration: 600, delay, easing: 'cubic-bezier(0.165, 0.84, 0.44, 1)', fill: 'backwards' });
      io.disconnect();
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
