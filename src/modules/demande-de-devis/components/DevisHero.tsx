import Image from "next/image";
import Link from "next/link";
import { Choice, ChoiceGroup } from "@/common/ui/form/ChoiceGroup";
import { Consent } from "@/common/ui/form/Consent";
import { FormSummary } from "@/common/ui/form/FormSummary";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { PickGroup } from "@/common/ui/form/PickGroup";
import { Select } from "@/common/ui/form/Select";
import { Step } from "@/common/ui/form/Steps";
import { StepNext, StepPrev } from "@/common/ui/form/Steps";
import { SubmitButton } from "@/common/ui/form/SubmitButton";
import { Textarea } from "@/common/ui/form/Textarea";
import { routes } from "@/common/config/routes";

export function DevisHero() {
  return (
    <section aria-labelledby="h1" className="vh">
      <div className="pic">
        <Image
          alt="Grues au-dessus d'un quartier de logements en construction"
          src="/images/grues-au-dessus-d-un-quartier.jpg"
          width={1280}
          height={1920}
          priority
        />
      </div>
      <div className="foot">
        <div style={{ gridColumn: "1 / span 6" }}>
          <nav aria-label="Fil d'Ariane" className="crumbs">
            <Link href={routes.accueil}>Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Demander un devis</span>
          </nav>
          <h1 id="h1" style={{ marginTop: "20px" }}>
            Devis d'assurance construction <span className="ac">en trois étapes</span>
          </h1>
          <p className="lead">
            Dommages-ouvrage, CNR, TRC, responsabilités civiles et caution GFA : décrivez votre opération, le cabinet
            vous rappelle avec une proposition.
          </p>
          <div className="facts">
            <div>
              <b>3 étapes</b>
              <span>Environ deux minutes [à valider]</span>
            </div>
            <div>
              <b>Une demande</b>
              <span>Pour plusieurs garanties</span>
            </div>
            <div>
              <b>Sans engagement</b>
              <span>Une étude ne vous engage pas à souscrire</span>
            </div>
          </div>
        </div>
        <LeadForm kind="etude" className="fcard" style={{ gridColumn: "7 / span 6" }}>
          <Step n={1} className="step">
            <div className="prog" aria-hidden="true">
              <i className="on" />
              <i />
              <i />
            </div>
            <p className="t-label" style={{ marginTop: "16px" }}>
              Étape 1 sur 3
            </p>
            <h2 id="h-form" className="t-h2" tabIndex={-1} style={{ marginTop: "8px" }}>
              Votre opération
            </h2>
            <fieldset style={{ border: "0", padding: "0", margin: "32px 0 0" }}>
              <legend className="t-body" style={{ fontWeight: "600", marginBottom: "14px" }}>
                Vous êtes
              </legend>
              <ChoiceGroup
                name="vous-etes"
                defaultValue="Promoteur immobilier"
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}
                aria-labelledby="lg-vous-etes"
              >
                <Choice value="Promoteur immobilier" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Promoteur immobilier
                </Choice>
                <Choice value="Marchand de biens" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Marchand de biens
                </Choice>
                <Choice value="Maître d'ouvrage, lotisseur" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Maître d'ouvrage, lotisseur
                </Choice>
                <Choice value="Autre profil" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Autre profil
                </Choice>
              </ChoiceGroup>
            </fieldset>{" "}
            <label className="fld" style={{ marginTop: "28px" }}>
              <span className="l">Type d'opération</span>
              <Select name="type-d-operation" id="fld-1" className="inp">
                <option>Logements collectifs neufs</option>
              </Select>
            </label>{" "}
            <fieldset style={{ border: "0", padding: "0", margin: "28px 0 0" }}>
              <legend className="t-body" style={{ fontWeight: "600", marginBottom: "14px" }}>
                Où en est l'opération ?
              </legend>
              <ChoiceGroup
                name="ou-en-est-l-operation"
                defaultValue="Permis obtenu, avant chantier"
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}
                aria-labelledby="lg-ou-en-est-l-operation"
              >
                <Choice value="Montage, avant le permis" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Montage, avant le permis
                </Choice>
                <Choice value="Permis obtenu, avant chantier" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Permis obtenu, avant chantier
                </Choice>
                <Choice value="Chantier en cours" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Chantier en cours
                </Choice>
                <Choice value="Après la livraison" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Après la livraison
                </Choice>
              </ChoiceGroup>
            </fieldset>
            <FormSummary />
            <div className="acts" style={{ display: "flex", justifyContent: "flex-end", marginTop: "36px" }}>
              <StepNext className="btn btn-primary">
                Continuer vers l'étape 2 <Icon name="arrow" />
              </StepNext>
            </div>
          </Step>
          <Step n={2} className="step">
            <div className="prog" aria-hidden="true">
              <i className="on" />
              <i className="on" />
              <i />
            </div>
            <p className="t-label" style={{ marginTop: "16px" }}>
              Étape 2 sur 3
            </p>
            <h2 className="t-h2" style={{ marginTop: "8px" }} tabIndex={-1}>
              Le chantier
            </h2>
            <div className="st-grid">
              {" "}
              <label className="fld">
                <span className="l">Commune du projet</span>
                <Input
                  name="commune-du-projet"
                  id="d-ville"
                  rule="text"
                  required
                  className="inp"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="Ex. Lyon 7e"
                />
              </label>{" "}
              <label className="fld">
                <span className="l">Coût prévisionnel des travaux (€ HT)</span>
                <Input
                  name="cout-previsionnel-des-travaux-ht"
                  id="d-cout"
                  rule="number"
                  required
                  className="inp"
                  inputMode="numeric"
                  placeholder="Ex. 4 500 000"
                />
              </label>{" "}
              <label className="fld">
                <span className="l">
                  Ouverture du chantier prévue <em>(facultatif)</em>
                </span>
                <Input
                  name="ouverture-du-chantier-prevue-facultatif"
                  id="d-date"
                  rule="text"
                  className="inp"
                  type="text"
                  placeholder="Ex. mars 2027"
                />
              </label>{" "}
              <label className="fld">
                <span className="l">
                  Nombre de logements <em>(facultatif)</em>
                </span>
                <Input
                  name="nombre-de-logements-facultatif"
                  id="d-lots"
                  rule="number"
                  className="inp"
                  inputMode="numeric"
                  placeholder="Ex. 24"
                />
              </label>{" "}
            </div>
            <PickGroup
              name="garanties"
              className="pick-group"
              style={{ border: "0", padding: "0", margin: "28px 0 0" }}
            >
              <legend className="t-body" style={{ fontWeight: "600", marginBottom: "14px" }}>
                Garanties à étudier
              </legend>
              <div className="picks">
                <label className="pick">
                  <input type="checkbox" id="d-g0" name="garanties" value="Dommages-ouvrage" />
                  Dommages-ouvrage
                </label>
                <label className="pick">
                  <input type="checkbox" id="d-g1" name="garanties" value="CNR" />
                  CNR
                </label>
                <label className="pick">
                  <input type="checkbox" id="d-g2" name="garanties" value="TRC" />
                  TRC
                </label>
                <label className="pick">
                  <input type="checkbox" id="d-g3" name="garanties" value="RC maître d'ouvrage" />
                  RC maître d'ouvrage
                </label>
                <label className="pick">
                  <input type="checkbox" id="d-g4" name="garanties" value="RC Pro" />
                  RC Pro
                </label>
                <label className="pick">
                  <input type="checkbox" id="d-g5" name="garanties" value="Caution GFA" />
                  Caution GFA
                </label>
                <label className="pick">
                  <input type="checkbox" id="d-g6" name="garanties" value="Je ne sais pas encore" />
                  Je ne sais pas encore
                </label>
              </div>
            </PickGroup>
            <FormSummary />
            <div className="st-acts">
              <StepPrev className="back">Revenir à l'étape 1</StepPrev>
              <StepNext className="btn btn-primary">
                Continuer vers l'étape 3 <Icon name="arrow" />
              </StepNext>
            </div>
          </Step>
          <Step n={3} className="step">
            <div className="prog" aria-hidden="true">
              <i className="on" />
              <i className="on" />
              <i className="on" />
            </div>
            <p className="t-label" style={{ marginTop: "16px" }}>
              Étape 3 sur 3
            </p>
            <h2 className="t-h2" style={{ marginTop: "8px" }} tabIndex={-1}>
              Vos coordonnées
            </h2>
            <div className="st-grid">
              {" "}
              <label className="fld">
                <span className="l">Nom et prénom</span>
                <Input
                  name="nom-et-prenom"
                  id="d-nom"
                  rule="text"
                  required
                  className="inp"
                  type="text"
                  autoComplete="name"
                />
              </label>{" "}
              <label className="fld">
                <span className="l">Société</span>
                <Input
                  name="societe"
                  id="d-soc"
                  rule="text"
                  required
                  className="inp"
                  type="text"
                  autoComplete="organization"
                />
              </label>{" "}
              <label className="fld">
                <span className="l">E-mail professionnel</span>
                <Input
                  name="e-mail-professionnel"
                  id="d-mail"
                  rule="email"
                  required
                  className="inp"
                  type="email"
                  autoComplete="email"
                />
              </label>{" "}
              <label className="fld">
                <span className="l">Téléphone</span>
                <Input
                  name="telephone"
                  id="d-tel"
                  rule="phone"
                  required
                  className="inp"
                  type="tel"
                  autoComplete="tel"
                />
              </label>{" "}
              <label className="fld full">
                <span className="l">
                  Précisions sur l'opération <em>(facultatif)</em>
                </span>
                <Textarea
                  name="precisions-sur-l-operation-facultatif"
                  id="d-msg"
                  rule="text"
                  className="inp"
                  rows={3}
                />
              </label>{" "}
              <Consent id="d-rgpd" className="chk full">
                {" "}
                <span>
                  J'accepte que mes données soient utilisées pour traiter ma demande. Voir la{" "}
                  <Link className="ulink" href={routes.mentions}>
                    politique de confidentialité
                  </Link>
                  .
                </span>
              </Consent>{" "}
            </div>
            <FormSummary />
            <div className="st-acts">
              <StepPrev className="back">Revenir à l'étape 2</StepPrev>
              <SubmitButton className="btn btn-primary">
                Envoyer ma demande <Icon name="arrow" />
              </SubmitButton>
            </div>
          </Step>
        </LeadForm>
      </div>
    </section>
  );
}
