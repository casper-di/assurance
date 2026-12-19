import type { SVGProps } from "react";

type Name = "arrow" | "arrow-sm" | "phone" | "document" | "check" | "check-lg";

const common = { "aria-hidden": true, fill: "none", stroke: "currentColor" } as const;

/** Icônes au trait utilisées sur tout le site. */
export function Icon({ name, ...rest }: { name: Name } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case "arrow":
      return (
        <svg {...common} width="20" height="18" viewBox="0 0 20 18" strokeWidth="1.2" strokeLinecap="butt" {...rest}>
          <path d="M1 9h17" />
          <path d="M10.5 1.5L18 9l-7.5 7.5" />
        </svg>
      );
    case "arrow-sm":
      return (
        <svg {...common} width="12" height="11" viewBox="0 0 20 18" strokeWidth="1.6" {...rest}>
          <path d="M1 9h17" />
          <path d="M10.5 1.5L18 9l-7.5 7.5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common} width="16" height="16" viewBox="0 0 24 24" strokeWidth="1.2" {...rest}>
          <path d="M5 3.5h4l1.8 4.6-2.4 1.5a11 11 0 0 0 6 6l1.5-2.4 4.6 1.8v4a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
        </svg>
      );
    case "document":
      return (
        <svg className="doc" width="20" height="24" viewBox="0 0 22 26" aria-hidden {...rest}>
          <path d="M1.5 1.5h12l7 7v16h-19z" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M13.5 1.5v7h7" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 14h11M5 18h11M5 22h7" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "check":
      return (
        <svg {...common} width="14" height="14" viewBox="0 0 24 24" strokeWidth="3" {...rest}>
          <path d="M4 12.5l5 5L20 6.5" />
        </svg>
      );
    case "check-lg":
      return (
        <svg
          {...common}
          width="26"
          height="26"
          viewBox="0 0 24 24"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...rest}
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      );
  }
}
