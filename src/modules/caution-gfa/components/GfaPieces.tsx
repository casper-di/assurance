import Image from "next/image";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { SubmitButton } from "@/common/ui/form/SubmitButton";

export function GfaPieces() {
  return (
    <section aria-labelledby="h-prep" className="prep5">
      <Image className="bgp" alt="" src="/images/photo.jpg" width={1200} height={900} />
      <div className="shell">
        <div className="float">
          <h2 id="h-prep" className="t-h2">
            Ce qu'il faut <span className="ac g">préparer pour votre GFA</span>
          </h2>
          <p className="t-lead lead">
            Le garant étudie l'opération et la solidité de la société qui la porte. Recevez la liste à garder sous la
            main.
          </p>
          <div className="lst">
            <div>
              <h3>L'opération</h3>
              <ul>
                <li>
                  <Icon name="document" />
                  <span>Le bilan financier prévisionnel</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>Le plan de financement et l'accord bancaire</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>Le permis de construire purgé de recours</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>L'état des réservations signées</span>
                </li>
              </ul>
            </div>
            <div>
              <h3>La société</h3>
              <ul>
                <li>
                  <Icon name="document" />
                  <span>Les statuts de la société de programme</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>Les derniers bilans</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>Les opérations déjà livrées</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>[Autres pièces demandées par le garant]</span>
                </li>
              </ul>
            </div>
          </div>
          <LeadForm kind="liste" className="inline-form" aria-label="Recevoir la liste des pièces">
            <div className="fld">
              <label htmlFor="p-mail">Votre e-mail</label>
              <Input name="votre-e-mail" id="p-mail" rule="email" required type="email" autoComplete="email" />
            </div>
            <SubmitButton className="btn btn-primary">
              Recevoir la liste <Icon name="arrow" />
            </SubmitButton>
          </LeadForm>
          <p className="note">Il manque une pièce ? Envoyez la demande quand même. Liste à confirmer par le cabinet.</p>
        </div>
      </div>
    </section>
  );
}
