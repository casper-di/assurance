import Image from "next/image";
import Link from "next/link";
import { routes } from "@/common/config/routes";

export function FaqHero() {
  return (
    <section aria-labelledby="h1" className="fq1 on-dark">
      <div className="tx">
        <nav aria-label="Fil d'Ariane" className="crumbs">
          <Link href={routes.accueil}>Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Questions fréquentes</span>
        </nav>
        <h1 id="h1">Questions fréquentes</h1>
        <p className="lead">
          Dommages-ouvrage, GFA, délais, pièces à fournir : les réponses du cabinet, classées par thème.
        </p>
        <nav className="topics" aria-label="Thèmes">
          <a href="#t-do">
            <span>
              <b>Dommages-ouvrage</b>
              <small>3 questions</small>
            </span>
            <i>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 4v15" />
                <path d="M5 12l7 7 7-7" />
              </svg>
            </i>
          </a>
          <a href="#t-gfa">
            <span>
              <b>Caution GFA</b>
              <small>2 questions</small>
            </span>
            <i>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 4v15" />
                <path d="M5 12l7 7 7-7" />
              </svg>
            </i>
          </a>
          <a href="#t-delais">
            <span>
              <b>Délais et pièces</b>
              <small>2 questions</small>
            </span>
            <i>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 4v15" />
                <path d="M5 12l7 7 7-7" />
              </svg>
            </i>
          </a>
          <a href="#t-cabinet">
            <span>
              <b>Le cabinet</b>
              <small>2 questions</small>
            </span>
            <i>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 4v15" />
                <path d="M5 12l7 7 7-7" />
              </svg>
            </i>
          </a>
        </nav>
      </div>
      <div className="pic">
        <Image
          alt="Immeuble en travaux sous échafaudages, dans une rue de ville"
          src="/images/immeuble-en-travaux.jpg"
          width={960}
          height={720}
          priority
        />
      </div>
    </section>
  );
}
