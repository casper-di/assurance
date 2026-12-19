import Image from "next/image";
import Link from "next/link";
import { Consent } from "@/common/ui/form/Consent";
import { FormSummary } from "@/common/ui/form/FormSummary";
import { Icon } from "@/common/ui/Icon";
import { Input } from "@/common/ui/form/Input";
import { LeadForm } from "@/common/blocks/LeadForm";
import { SubmitButton } from "@/common/ui/form/SubmitButton";
import { Textarea } from "@/common/ui/form/Textarea";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function ContactHero() {
  return (
    <section aria-labelledby="h1" className="ct1">
      <div className="shell">
        <div style={{ gridColumn: "1 / span 5" }}>
          <nav aria-label="Fil d'Ariane" className="crumbs">
            <Link href={routes.accueil}>Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <h1 id="h1">Contacter le cabinet</h1>
          <p className="lead">
            Par téléphone, par e-mail ou avec le formulaire : votre message arrive directement à votre interlocuteur.
          </p>
          <div className="ways">
            <a href="tel:+33100000000">
              <i>
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M5 3.5h4l1.8 4.6-2.4 1.5a11 11 0 0 0 6 6l1.5-2.4 4.6 1.8v4a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
                </svg>
              </i>
              <span>
                <small>Téléphone</small>
                <b>{brand.phone.display}</b>
              </span>
            </a>{" "}
            <a href="mailto:contact@domaine.example">
              <i>
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="5.5" width="18" height="13" rx="2" />
                  <path d="M3.5 7l8.5 6 8.5-6" />
                </svg>
              </i>
              <span>
                <small>E-mail</small>
                <b>{brand.email.display}</b>
              </span>
            </a>{" "}
            <div className="w">
              <i>
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              </i>
              <span>
                <small>Adresse, sur rendez-vous</small>
                <b>[Rue, quartier, ville]</b>
              </span>
            </div>
          </div>
          <div className="meta">
            <p>
              <b>Horaires</b>[Du lundi au vendredi, horaires à confirmer]
            </p>
            <p>
              <b>Délai de réponse</b>[À confirmer par le cabinet]
            </p>
          </div>
        </div>
        <div className="stage" style={{ gridColumn: "6 / span 7" }}>
          <div className="pic">
            <Image
              alt="Main qui compose un numéro sur un téléphone posé à côté d'un ordinateur portable"
              src="/images/main-qui-compose-un-numero.jpg"
              width={1280}
              height={854}
              priority
            />
          </div>
          <LeadForm kind="message" aria-labelledby="h-msg">
            <h2 id="h-msg">Écrire au cabinet</h2>
            <p className="t-cap" style={{ marginTop: "8px" }}>
              Tous les champs sont nécessaires, sauf mention contraire.
            </p>{" "}
            <label className="fld" style={{ marginTop: "22px" }}>
              <span className="l">Nom</span>
              <Input name="nom" id="fld-1" rule="text" required className="inp" type="text" autoComplete="name" />
            </label>{" "}
            <label className="fld" style={{ marginTop: "18px" }}>
              <span className="l">E-mail ou téléphone</span>
              <Input name="e-mail-ou-telephone" id="fld-2" rule="emailOrPhone" required className="inp" type="text" />
            </label>{" "}
            <label className="fld" style={{ marginTop: "18px" }}>
              <span className="l">Votre message</span>
              <Textarea name="votre-message" id="fld-3" rule="text" required className="inp" />
            </label>{" "}
            <Consent id="fld-4" className="chk" style={{ marginTop: "20px" }}>
              {" "}
              <span>
                J'accepte que mes données soient utilisées pour traiter ma demande. Voir la{" "}
                <Link className="ulink" href={routes.mentions}>
                  politique de confidentialité
                </Link>
                .
              </span>
            </Consent>{" "}
            <FormSummary />
            <div className="acts" style={{ display: "flex", justifyContent: "flex-end", marginTop: "22px" }}>
              <SubmitButton className="btn btn-em">
                Envoyer mon message <Icon name="arrow" />
              </SubmitButton>
            </div>
          </LeadForm>
        </div>
      </div>
    </section>
  );
}
