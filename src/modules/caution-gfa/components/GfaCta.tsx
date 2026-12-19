import Image from "next/image";
import { FormSummary } from "@/common/ui/form/FormSummary";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { Select } from "@/common/ui/form/Select";
import { SubmitButton } from "@/common/ui/form/SubmitButton";
import { brand } from "@/common/content/brand";

export function GfaCta() {
  return (
    <section aria-labelledby="h-act" className="sec act5">
      <div className="shell">
        <div className="wrapc">
          <LeadForm kind="rappel" className="fpan" aria-labelledby="h-act">
            <h2 id="h-act" className="t-h2">
              Préparez votre GFA <span className="ac g">avant la signature des ventes</span>
            </h2>
            <p className="t-lead">
              Présentez l'opération et votre calendrier de commercialisation. Le cabinet vous rappelle. [Délai de rappel
              à confirmer]
            </p>
            <div className="fgrid">
              <div className="fld full">
                <label htmlFor="c-nom">
                  Nom{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <Input name="nom" id="c-nom" rule="text" required autoComplete="name" />
              </div>
              <div className="fld">
                <label htmlFor="c-tel">
                  Téléphone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <Input name="telephone" id="c-tel" rule="phone" required type="tel" autoComplete="tel" />
              </div>
              <div className="fld">
                <label htmlFor="c-cr">Créneau</label>
                <Select name="creneau" id="c-cr">
                  <option>Matin</option>
                  <option>Après-midi</option>
                </Select>
              </div>
              <div className="fld full">
                <label htmlFor="c-soc">Société</label>
                <Input name="societe" id="c-soc" rule="text" autoComplete="organization" />
              </div>
            </div>
            <FormSummary />
            <div className="btns">
              <SubmitButton className="btn btn-primary">
                Être rappelé par le cabinet <Icon name="arrow" />
              </SubmitButton>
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
            <p
              className="note"
              style={{ marginTop: "14px", font: "500 13.5px/1.45 Montserrat,Arial,sans-serif", color: "#4D5A5F" }}
            >
              * Champs obligatoires.
            </p>
          </LeadForm>
          <div className="ph">
            <Image
              alt="Ouvriers coulant une dalle de béton sur un chantier"
              src="/images/ouvriers-coulant-une-dalle.jpg"
              width={960}
              height={720}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
