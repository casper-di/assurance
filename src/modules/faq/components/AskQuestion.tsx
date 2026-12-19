import Image from "next/image";
import { FormSummary } from "@/common/ui/form/FormSummary";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { SubmitButton } from "@/common/ui/form/SubmitButton";
import { Textarea } from "@/common/ui/form/Textarea";
import { brand } from "@/common/content/brand";

export function AskQuestion() {
  return (
    <section aria-labelledby="h-act" className="sec fq3">
      <div className="shell">
        <div className="band on-dark">
          <div className="tx">
            <h2 id="h-act">Vous n'avez pas trouvé votre réponse ?</h2>
            <p className="lead">
              Posez votre question : votre interlocuteur vous répond directement. [Délai à confirmer]
            </p>
            <LeadForm kind="question">
              {" "}
              <label className="fld">
                <span className="l">Nom</span>
                <Input name="nom" id="fld-1" rule="text" required className="inp" type="text" autoComplete="name" />
              </label>{" "}
              <label className="fld">
                <span className="l">E-mail ou téléphone</span>
                <Input name="e-mail-ou-telephone" id="fld-2" rule="emailOrPhone" required className="inp" type="text" />
              </label>{" "}
              <label className="fld full">
                <span className="l">Votre question</span>
                <Textarea name="votre-question" id="fld-3" rule="text" required className="inp" rows={3} />
              </label>{" "}
              <FormSummary />
              <div className="row full">
                <a className="call-a" href="tel:+33100000000">
                  <span className="disk">
                    <Icon name="phone" />
                  </span>
                  <span className="tx">
                    <span className="k">Appeler le cabinet</span>
                    <span className="v">{brand.phone.display}</span>
                  </span>
                </a>
                <SubmitButton className="btn btn-em">
                  Poser ma question <Icon name="arrow" />
                </SubmitButton>
              </div>
            </LeadForm>
          </div>
          <div className="pic">
            <Image
              alt="Bureau clair, classeurs de couleur sur une étagère et poste de travail"
              src="/images/bureau-clair-classeurs-de-couleur.jpg"
              width={1280}
              height={960}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
