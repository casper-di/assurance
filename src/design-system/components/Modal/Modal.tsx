'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './Modal.module.css';

export interface ModalProps { open: boolean; onClose: () => void; title: string; children: ReactNode; placement?: 'center' | 'full'; }

/** Fenêtre modale basée sur <dialog> (piège de focus et Échap natifs). */
export function Modal({ open, onClose, title, children, placement = 'center' }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={`${s.dialog} ${s[placement]}`} aria-label={title} onClose={onClose} onCancel={onClose}>
      <div className={s.head}>
        <p className={s.title}>{title}</p>
        <button type="button" className={s.close} onClick={onClose} aria-label="Fermer"><Icon name="close" size={20} /></button>
      </div>
      <div className={s.content}>{children}</div>
    </dialog>
  );
}
