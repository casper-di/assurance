import Image from "next/image";
import Link from "next/link";
import { FormSummary } from "@/common/ui/form/FormSummary";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { Textarea } from "@/common/ui/form/Textarea";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function MetierAbsent() {
  return (
    <section aria-labelledby="h-act" className="sec mea">
      <div className="shell">
        <div className="ctab">
          <div>
            <h2 id="h-act" className="big">
              Votre métier n'est pas dans la liste ?
            </h2>
            <p className="lead">
              AMO, investisseur, foncière : décrivez votre opération, le cabinet vous dit quelles garanties étudier.
            </p>
            <LeadForm kind="etude">
              {" "}
              <label className="fld">
                <span className="l">Votre métier</span>
                <Input
                  name="votre-metier"
                  id="fld-1"
                  rule="text"
                  required
                  className="inp"
                  type="text"
                  placeholder="Ex. AMO, foncière"
                />
              </label>{" "}
              <label className="fld">
                <span className="l">E-mail</span>
                <Input
                  name="e-mail"
                  id="fld-2"
                  rule="email"
                  required
                  className="inp"
                  type="email"
                  autoComplete="email"
                />
              </label>{" "}
              <label className="fld full">
                <span className="l">Votre opération</span>
                <Textarea name="votre-operation" id="fld-3" rule="text" required className="inp" rows={3} />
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
                <Link className="btn btn-cob" href={routes.devis}>
                  Décrire mon opération <Icon name="arrow" />
                </Link>
              </div>
            </LeadForm>
          </div>
          <div className="pic">
            <Image
              alt="Maisons d'un lotissement récent, façades claires et toits de tuiles"
              src="/images/maisons-d-un-lotissement-recent.jpg"
              width={1280}
              height={854}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
