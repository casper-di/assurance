export type IconName = 'info' | 'arrow' | 'arrowSmall' | 'phone' | 'mail' | 'plus' | 'close' | 'menu' | 'check' | 'alert' | 'chevronLeft' | 'chevronRight' | 'chevronDown';

const paths: Record<IconName, string> = {
  info: 'M12 11v6M12 7.5v.5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  arrow: 'M2 12h19M14 5l7 7-7 7',
  arrowSmall: 'M3 12h17M14 6l6 6-6 6',
  phone: 'M5 3.5h4l1.8 4.6-2.4 1.5a11 11 0 0 0 6 6l1.5-2.4 4.6 1.8v4a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  plus: 'M12 5v14M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  alert: 'M12 7v6M12 16.5v.5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  chevronLeft: 'M15 5l-7 7 7 7',
  chevronRight: 'M9 5l7 7-7 7',
  chevronDown: 'M5 9l7 7 7-7',
};

export interface IconProps { name: IconName; size?: number; strokeWidth?: number; className?: string; title?: string; }

/** Icônes au trait (1,2 px, extrémités carrées). Décoratives par défaut (aria-hidden). */
export function Icon({ name, size = 20, strokeWidth = 1.3, className, title }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="butt" strokeLinejoin="miter" className={className} aria-hidden={title ? undefined : true} role={title ? 'img' : undefined}>
      {title && <title>{title}</title>}
      <path d={paths[name]} />
    </svg>
  );
}
