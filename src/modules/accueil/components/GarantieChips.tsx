"use client";

import type { Garantie } from "@/common/content/garanties";

type Props = {
  items: Garantie[];
  kind: "s" | "c";
  isSelected: (code: string) => boolean;
  onPick: (code: string) => void;
};

/** Pastilles cliquables : « à souscrire » (s) ou « vous êtes couvert par » (c). */
export function GarantieChips({ items, kind, isSelected, onPick }: Props) {
  return (
    <>
      {items.map((g) => {
        const on = isSelected(g.code);
        return (
          <button
            key={g.code}
            type="button"
            className={`chip chip-${kind}${on ? " is-sel" : ""}`}
            aria-pressed={on}
            onClick={() => onPick(g.code)}
          >
            {g.code}
          </button>
        );
      })}
    </>
  );
}
