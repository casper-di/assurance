import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import s from './Form.module.css';

interface FieldBase { id: string; label: string; required?: boolean; optionalLabel?: string; error?: string; hint?: string; className?: string; }


function FieldShell({ id, label, required, optionalLabel = 'facultatif', error, hint, className, children }: FieldBase & { children: ReactNode }) {
  return (
    <div className={cx(s.field, className)}>
      <label htmlFor={id} className={s.label}>
        {label} <em>({required ? 'obligatoire' : optionalLabel})</em>
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className={s.hint}>{hint}</p>}
      {error && <FormMessage id={`${id}-error`} tone="error">{error}</FormMessage>}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

export type InputProps = FieldBase & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>;
export function Input({ id, label, required, optionalLabel, error, hint, className, ...rest }: InputProps) {
  return (
    <FieldShell {...{ id, label, required, optionalLabel, error, hint, className }}>
      <input id={id} name={id} required={required} aria-invalid={!!error} aria-describedby={describedBy(id, error, hint)} className={cx(s.control, error && s.invalid)} {...rest} />
    </FieldShell>
  );
}

export type TextareaProps = FieldBase & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'>;
export function Textarea({ id, label, required, optionalLabel, error, hint, className, ...rest }: TextareaProps) {
  return (
    <FieldShell {...{ id, label, required, optionalLabel, error, hint, className }}>
      <textarea id={id} name={id} required={required} aria-invalid={!!error} aria-describedby={describedBy(id, error, hint)} className={cx(s.control, s.textarea, error && s.invalid)} {...rest} />
    </FieldShell>
  );
}

export type SelectProps = FieldBase & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & { options: { value: string; label: string }[]; placeholder?: string };
export function Select({ id, label, required, optionalLabel, error, hint, className, options, placeholder, ...rest }: SelectProps) {
  return (
    <FieldShell {...{ id, label, required, optionalLabel, error, hint, className }}>
      <span className={s.selectWrap}>
        <select id={id} name={id} required={required} aria-invalid={!!error} aria-describedby={describedBy(id, error, hint)} className={cx(s.control, s.select, error && s.invalid)} {...rest}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Icon name="chevronDown" size={16} className={s.chevron} />
      </span>
    </FieldShell>
  );
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'id'> { id: string; children: ReactNode; error?: string; }
export function Checkbox({ id, children, error, ...rest }: CheckboxProps) {
  return (
    <div className={s.field}>
      <label className={s.check} htmlFor={id}>
        <input type="checkbox" id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...rest} />
        <span>{children}</span>
      </label>
      {error && <FormMessage id={`${id}-error`} tone="error">{error}</FormMessage>}
    </div>
  );
}

/** Message de champ ou de formulaire : texte + icône, jamais la couleur seule. */
export function FormMessage({ id, tone, children }: { id?: string; tone: 'error' | 'success'; children: ReactNode }) {
  return (
    <p id={id} className={cx(s.msg, s[tone])} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon name={tone === 'error' ? 'alert' : 'check'} size={16} />{children}
    </p>
  );
}
