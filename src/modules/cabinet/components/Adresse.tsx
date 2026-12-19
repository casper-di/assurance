import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function Adresse() {
  return (
    <section aria-labelledby="h-where" className="sec cb5 on-dark">
      <div className="shell cols" style={{ alignItems: "center" }}>
        <div style={{ gridColumn: "1 / span 5" }}>
          <h2 id="h-where" className="big">
            Le cabinet, à [quartier, ville]
          </h2>
          <p className="lead">[Rue, quartier], sur rendez-vous. [Horaires à confirmer]</p>
          <div className="acts">
            <Link className="btn btn-ja" href={routes.contact}>
              Être rappelé <Icon name="arrow" />
            </Link>
          </div>
        </div>
        <div className="map" style={{ gridColumn: "7 / span 6" }}>
          <svg width="100%" height="100%" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g stroke="#3C4149" strokeWidth="10" fill="none">
              <path d="M-10 120 L620 90" />
              <path d="M-10 260 L620 300" />
              <path d="M180 -10 L220 380" />
              <path d="M420 -10 L380 380" />
            </g>
            <g stroke="#383C44" strokeWidth="4" fill="none">
              <path d="M-10 190 L620 200" />
              <path d="M300 -10 L300 380" />
            </g>
            <circle cx="300" cy="196" r="14" fill="#C9A24A" />
            <circle cx="300" cy="196" r="5" fill="#1C1C1C" />
          </svg>
        </div>
      </div>
    </section>
  );
}
