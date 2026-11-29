'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../Icon';
import s from './Feedback.module.css';

export type Tone = 'info' | 'success' | 'warning' | 'error';
const ICON: Record<Tone, IconName> = { info: 'info', success: 'check', warning: 'alert', error: 'alert' };

export interface AlertProps { tone?: Tone; title: string; children?: ReactNode; autoFocus?: boolean; onClose?: () => void; action?: ReactNode; id?: string; }

/** Encadré de retour : icône + titre + texte, jamais la couleur seule. `autoFocus` le fait annoncer et le rend visible. */
export function Alert({ tone = 'info', title, children, autoFocus, onClose, action, id }: AlertProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (autoFocus) { ref.current?.focus(); ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, [autoFocus, title]);
  return (
    <div ref={ref} id={id} tabIndex={autoFocus ? -1 : undefined} role={tone === 'error' ? 'alert' : 'status'} className={cx(s.alert, s[tone])}>
      <span className={s.icon}><Icon name={ICON[tone]} size={18} strokeWidth={1.6} /></span>
      <div className={s.content}>
        <p className={s.title}>{title}</p>
        {children && <div className={s.body}>{children}</div>}
        {action && <div className={s.action}>{action}</div>}
      </div>
      {onClose && <button type="button" className={s.close} onClick={onClose} aria-label="Fermer le message"><Icon name="close" size={16} /></button>}
    </div>
  );
}

/** Bandeau pleine largeur (annonce, maintenance, information réglementaire). */
export function Banner({ tone = 'info', children }: { tone?: Tone; children: ReactNode }) {
  return <div role="status" className={cx(s.banner, s[tone])}><Icon name={ICON[tone]} size={16} strokeWidth={1.6} /><span>{children}</span></div>;
}

/** Indicateur de chargement (respecte prefers-reduced-motion). */
export function Spinner({ label = 'Chargement' }: { label?: string }) {
  return <span className={s.spinner} role="status" aria-label={label} />;
}

/* ---------- Toasts ---------- */
interface ToastItem { id: number; tone: Tone; title: string; text?: string; }
const ToastCtx = createContext<(t: Omit<ToastItem, 'id'>) => void>(() => {});

/** Fournisseur de notifications éphémères (6 s, fermables, annoncées aux lecteurs d'écran). */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const remove = useCallback((id: number) => setItems((l) => l.filter((x) => x.id !== id)), []);
  const push = useCallback((t: Omit<ToastItem, 'id'>) => {
    const id = Date.now() + Math.random();
    setItems((l) => [...l.slice(-2), { ...t, id }]);
    window.setTimeout(() => remove(id), 6000);
  }, [remove]);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className={s.toasts} aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={cx(s.toast, s[t.tone])}>
            <span className={s.icon}><Icon name={ICON[t.tone]} size={18} strokeWidth={1.6} /></span>
            <div className={s.content}><p className={s.title}>{t.title}</p>{t.text && <p className={s.body}>{t.text}</p>}</div>
            <button type="button" className={s.close} onClick={() => remove(t.id)} aria-label="Fermer la notification"><Icon name="close" size={16} /></button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => useContext(ToastCtx);
