import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { SubmitButton } from "@/common/ui/form/SubmitButton";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function GfaHero() {
  return (
    <section aria-labelledby="h1" className="hero3">
      <div className="pic">
        <Image
          alt="Grue de chantier au crépuscule au-dessus de la ville"
          src="/images/grue-de-chantier-au-crepuscule.jpg"
          width={1280}
          height={810}
          priority
        />
      </div>
      <div className="foot">
        <div style={{ gridColumn: "1 / span 6" }}>
          <nav aria-label="Fil d'Ariane" className="crumbs" style={{ color: "#FFF" }}>
            <Link style={{ color: "#FFF" }} href={routes.accueil}>
              Accueil
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: "#FFF" }}>
              Caution GFA
            </span>
          </nav>
          <h1 id="h1" className="t-h1" style={{ marginTop: "20px" }}>
            Garantie financière d'achèvement (GFA) pour vendre en VEFA
          </h1>
          <p className="t-lead" style={{ marginTop: "20px", color: "#D9E2E5", maxWidth: "540px" }}>
            La caution exigée avant toute vente sur plan. Elle est délivrée pour ce chantier uniquement, et nous montons
            le dossier avec vous.
          </p>
          <dl style={{ marginTop: "28px", maxWidth: "560px" }}>
            <div>
              <dt>Pour qui</dt>
              <dd>Le promoteur qui vend en l'état futur d'achèvement</dd>
            </div>
            <div>
              <dt>Quand</dt>
              <dd>Avant la signature de la première vente chez le notaire</dd>
            </div>
            <div>
              <dt>Durée</dt>
              <dd>Jusqu'à l'achèvement constaté de l'immeuble</dd>
            </div>
          </dl>
          <div style={{ marginTop: "24px" }}>
            <a className="call-a" href="tel:+33100000000">
              <span className="disk">
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              </span>
              <span className="tx">
                <span className="k">Appeler le cabinet</span>
                <span className="v">{brand.phone.display}</span>
              </span>
            </a>
          </div>
        </div>
        <LeadForm kind="etude" className="form-card" style={{ gridColumn: "8 / span 5" }} aria-labelledby="f-gfa">
          <p id="f-gfa" className="fh">
            Demander ma GFA
          </p>
          <p className="sub">
            Décrivez l'opération en quelques chiffres. Le cabinet vous recontacte. [Délai à valider]
          </p>
          <div className="fgrid">
            <div className="fld">
              <label htmlFor="g-mt">Montant des travaux (€ HT)</label>
              <Input
                name="montant-des-travaux-ht"
                id="g-mt"
                rule="number"
                inputMode="numeric"
                placeholder="Ex. 4 500 000"
              />
            </div>
            <div className="fld">
              <label htmlFor="g-lots">Nombre de logements</label>
              <Input name="nombre-de-logements" id="g-lots" rule="number" inputMode="numeric" placeholder="Ex. 24" />
            </div>
            <div className="fld full">
              <label htmlFor="g-date">Première vente prévue</label>
              <Input name="premiere-vente-prevue" id="g-date" rule="text" placeholder="Ex. septembre 2027" />
            </div>
            <div className="fld">
              <label htmlFor="g-mail">
                E-mail{" "}
                <span className="req" aria-hidden="true">
                  *
                </span>
              </label>
              <Input name="e-mail" id="g-mail" rule="email" required type="email" autoComplete="email" />
            </div>
            <div className="fld">
              <label htmlFor="g-tel">Téléphone</label>
              <Input name="telephone" id="g-tel" rule="phone" type="tel" autoComplete="tel" />
            </div>
          </div>{" "}
          <SubmitButton className="btn btn-primary">
            Recevoir une proposition <Icon name="arrow" />
          </SubmitButton>{" "}
          <p className="note">* Champ obligatoire. Vos informations servent uniquement à traiter votre demande.</p>
        </LeadForm>
      </div>
    </section>
  );
}
