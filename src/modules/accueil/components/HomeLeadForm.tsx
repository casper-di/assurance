import { Consent } from "@/common/ui/form/Consent";
import { FormSummary } from "@/common/ui/form/FormSummary";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { Select } from "@/common/ui/form/Select";
import { SubmitButton } from "@/common/ui/form/SubmitButton";
import { Textarea } from "@/common/ui/form/Textarea";
import { brand } from "@/common/content/brand";

export function HomeLeadForm() {
  return (
    <section
      id="demande"
      aria-labelledby="h-dem"
      className="rb19 shell"
      style={{ paddingTop: "48px", paddingBottom: "48px" }}
    >
      <div className="st2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div
          className="rb20 on-dark"
          style={{
            background: "#002934",
            color: "#FFFFFF",
            borderRadius: "8px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: "820px",
          }}
        >
          <div>
            <h2 id="h-dem" className="rb21 t-h2" style={{ maxWidth: "520px" }}>
              Parlons de votre opération.
            </h2>
            <p className="rb22 t-lead" style={{ marginTop: "24px", maxWidth: "440px", color: "rgba(255,255,255,.78)" }}>
              Présentez votre projet en quelques lignes. Le cabinet vous rappelle pour préciser la demande. [Délai de
              rappel à confirmer]
            </p>
          </div>
          <div>
            <ul
              style={{
                borderTop: "1px solid rgba(255,255,255,.18)",
                paddingTop: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "14px",
                color: "rgba(255,255,255,.78)",
              }}
            >
              <li>Une demande peut porter sur plusieurs garanties.</li>
              <li>Une étude ne vaut pas engagement de souscription.</li>
            </ul>{" "}
            <a className="rb23 pstrip" href="tel:+33100000000" style={{ marginTop: "24px", height: "116px" }}>
              {" "}
              <span
                className="rb24"
                style={{
                  padding: "0 32px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                <span className="rb25 k" style={{ fontSize: "13px" }}>
                  Vous préférez appeler
                </span>
                <span
                  className="pnum rb26 sf"
                  style={{ fontSize: "32px", lineHeight: "1.1", letterSpacing: "-0.03em" }}
                >
                  {brand.phone.display}
                </span>
              </span>{" "}
              <span className="rb27 ic" aria-hidden="true" style={{ width: "116px" }}>
                <svg
                  aria-hidden="true"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M5 3.5h4l1.8 4.6-2.4 1.5a11 11 0 0 0 6 6l1.5-2.4 4.6 1.8v4a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
                </svg>
              </span>
            </a>{" "}
            <p style={{ marginTop: "12px", fontSize: "13px", color: "rgba(255,255,255,.6)" }}>
              [Horaires d'appel à confirmer]
            </p>
          </div>
        </div>
        <LeadForm
          kind="etude"
          className="rb28"
          aria-labelledby="h-form"
          style={{
            border: "1px solid #BFBFBF",
            borderRadius: "8px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          <div>
            <h3 id="h-form" className="t-acc">
              Votre demande
            </h3>
            <p className="rb29 t-cap" style={{ marginTop: "8px" }}>
              Les champs marqués « obligatoire » sont nécessaires pour vous recontacter.
            </p>
          </div>
          <div
            className="rb30"
            style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "20px 16px" }}
          >
            {" "}
            <label className="fld">
              <span className="l">
                Nom <em>(obligatoire)</em>
              </span>
              <Input
                name="nom-obligatoire"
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
                Société <em>(obligatoire)</em>
              </span>
              <Input
                name="societe-obligatoire"
                id="fld-2"
                rule="text"
                required
                className="inp"
                type="text"
                autoComplete="organization"
              />
            </label>{" "}
            <label className="fld">
              <span className="l">
                E-mail professionnel <em>(obligatoire)</em>
              </span>
              <Input
                name="e-mail-professionnel-obligatoire"
                id="fld-3"
                rule="email"
                required
                className="inp"
                type="email"
                autoComplete="email"
              />
            </label>{" "}
            <label className="fld">
              <span className="l">
                Téléphone <em>(obligatoire)</em>
              </span>
              <Input
                name="telephone-obligatoire"
                id="fld-4"
                rule="phone"
                required
                className="inp"
                type="tel"
                autoComplete="tel"
              />
            </label>{" "}
            <label className="fld">
              <span className="l">
                Vous êtes <em>(obligatoire)</em>
              </span>
              <Select name="vous-etes-obligatoire" id="fld-5" required className="inp">
                <option value="">Choisir</option>
                <option>Promoteur immobilier</option>
                <option>Marchand de biens</option>
                <option>Maître d'ouvrage</option>
                <option>Lotisseur</option>
                <option>AMO</option>
                <option>Autre</option>
              </Select>
            </label>{" "}
            <label className="fld">
              <span className="l">Garantie recherchée</span>
              <Select name="garantie-recherchee" id="fld-6" className="inp">
                <option>Je ne sais pas encore</option>
                <option>Plusieurs garanties</option>
                <optgroup label="Caution">
                  <option>GFA (garantie financière d'achèvement)</option>
                </optgroup>
                <optgroup label="Assurances">
                  <option>Dommages-ouvrage</option>
                  <option>CNR</option>
                  <option>TRC</option>
                  <option>RCMO</option>
                  <option>RC Pro</option>
                </optgroup>
              </Select>
            </label>{" "}
            <label className="fld" style={{ gridColumn: "1 / -1" }}>
              <span className="l">
                Votre opération en quelques mots <em>(facultatif)</em>
              </span>
              <Textarea
                name="votre-operation-en-quelques-mots-facultatif"
                id="fld-7"
                rule="text"
                className="inp"
                rows={3}
                placeholder="Type d'opération, localisation, calendrier, budget estimé"
              />
            </label>{" "}
            <Consent id="fld-8" className="chk" style={{ gridColumn: "1 / -1" }}>
              <span>
                J'accepte que mes données soient utilisées pour traiter ma demande. [Mention RGPD complète et lien vers
                la politique de confidentialité à fournir]
              </span>
            </Consent>{" "}
          </div>
          <FormSummary />
          <div
            className="frm-foot"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              paddingTop: "20px",
              borderTop: "1px solid #E5E4E4",
            }}
          >
            <p className="rb31 t-cap" style={{ maxWidth: "260px" }}>
              Sous réserve d'étude et d'acceptation par les partenaires concernés.
            </p>
            <SubmitButton className="btn btn-primary">
              Envoyer ma demande <Icon name="arrow" />
            </SubmitButton>
          </div>
        </LeadForm>
      </div>
    </section>
  );
}
