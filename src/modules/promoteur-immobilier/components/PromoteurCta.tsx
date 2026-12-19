import Image from "next/image";
import Link from "next/link";
import { FormSummary } from "@/common/ui/form/FormSummary";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { Select } from "@/common/ui/form/Select";
import { Textarea } from "@/common/ui/form/Textarea";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function PromoteurCta() {
  return (
    <section aria-labelledby="h-act" className="sec pra on-dark">
      <div className="shell">
        <h2 id="h-act">Faites étudier votre programme</h2>
        <p className="lead">La demande arrive pré-remplie avec votre métier. [Délai de rappel à confirmer]</p>
        <div className="grid">
          <LeadForm kind="etude">
            {" "}
            <label className="fld">
              <span className="l">Nom et prénom</span>
              <Input
                name="nom-et-prenom"
                id="fld-1"
                rule="text"
                required
                className="inp"
                type="text"
                autoComplete="name"
              />
            </label>{" "}
            <label className="fld">
              <span className="l">
                Société <em>(facultatif)</em>
              </span>
              <Input
                name="societe-facultatif"
                id="fld-2"
                rule="text"
                className="inp"
                type="text"
                autoComplete="organization"
              />
            </label>{" "}
            <label className="fld">
              <span className="l">E-mail</span>
              <Input name="e-mail" id="fld-3" rule="email" required className="inp" type="email" autoComplete="email" />
            </label>{" "}
            <label className="fld">
              <span className="l">Téléphone</span>
              <Input name="telephone" id="fld-4" rule="phone" required className="inp" type="tel" autoComplete="tel" />
            </label>{" "}
            <label className="fld">
              <span className="l">Type de programme</span>
              <Select name="type-de-programme" id="fld-5" className="inp">
                <option>Logements collectifs</option>
                <option>Maisons individuelles</option>
                <option>Tertiaire</option>
                <option>Programme mixte</option>
              </Select>
            </label>{" "}
            <label className="fld">
              <span className="l">Étape de l'opération</span>
              <Select name="etape-de-l-operation" id="fld-6" className="inp">
                <option>Lancement des ventes</option>
                <option>Terrain</option>
                <option>Permis</option>
                <option>Chantier</option>
                <option>Livraison</option>
              </Select>
            </label>{" "}
            <label className="fld full">
              <span className="l">
                Votre opération <em>(facultatif)</em>
              </span>
              <Textarea name="votre-operation-facultatif" id="fld-7" rule="text" className="inp" rows={3} />
            </label>{" "}
            <FormSummary />
            <div className="row full">
              <p>Métier pré-rempli : promoteur immobilier</p>
              <Link className="btn btn-sun" href={routes.devis}>
                Faire étudier mon opération <Icon name="arrow" />
              </Link>
            </div>
          </LeadForm>
          <div className="pic">
            <Image
              alt="Structure métallique d'un immeuble en construction, grue au sommet"
              src="/images/structure-metallique-d-un-immeuble.jpg"
              width={1280}
              height={854}
            />
            <a className="call-a" href="tel:+33100000000">
              <span className="disk">
                <Icon name="phone" />
              </span>
              <span className="tx">
                <span className="k">Appeler le cabinet</span>
                <span className="v">{brand.phone.display}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
