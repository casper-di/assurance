"use client";

import { createContext, useContext, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

type GroupValue = { value: string; select: (v: string) => void };
const GroupContext = createContext<GroupValue | null>(null);

type GroupProps = {
  name: string;
  defaultValue: string;
  className?: string;
  style?: CSSProperties;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  children: ReactNode;
};

const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** Cartes de choix qui se comportent comme des boutons radio, au clavier compris. */
export function ChoiceGroup({ name, defaultValue, children, ...rest }: GroupProps) {
  const [value, setValue] = useState(defaultValue);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = STEP[e.key];
    if (!d) return;
    const opts = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(":scope > [role=radio]"));
    const i = opts.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    e.preventDefault();
    const n = opts[(i + d + opts.length) % opts.length];
    setValue(n.dataset.value ?? "");
    n.focus();
  };
  return (
    <GroupContext.Provider value={{ value, select: setValue }}>
      <div role="radiogroup" data-value={value} onKeyDown={onKeyDown} {...rest}>
        {children}
        <input type="hidden" name={name} value={value} />
      </div>
    </GroupContext.Provider>
  );
}

type ChoiceProps = { value: string; className?: string; style?: CSSProperties; children: ReactNode };

export function Choice({ value, className = "opt", style, children }: ChoiceProps) {
  const group = useContext(GroupContext);
  if (!group) throw new Error("<Choice> doit être placé dans un <ChoiceGroup>.");
  const on = group.value === value;
  return (
    <label
      className={on ? `${className} is-sel` : className}
      style={style}
      role="radio"
      aria-checked={on}
      tabIndex={on ? 0 : -1}
      data-value={value}
      onClick={(e) => {
        e.preventDefault();
        group.select(value);
      }}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          group.select(value);
        }
      }}
    >
      {children}
    </label>
  );
}
