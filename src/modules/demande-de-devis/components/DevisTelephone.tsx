import Image from "next/image";
import { brand } from "@/common/content/brand";

export function DevisTelephone() {
  return (
    <section aria-labelledby="h-call" className="sec vp">
      <div className="shell">
        <div className="wrapc">
          <div className="ph">
            <Image
              alt="Bureau lumineux du cabinet"
              src="/images/bureau-lumineux-du-cabinet.jpg"
              width={1280}
              height={854}
            />
          </div>
          <div>
            <h2 id="h-call" className="t-h2">
              Vous préférez en parler <span>au téléphone ?</span>
            </h2>
            <p>Le cabinet prend votre demande de vive voix, puis vous rappelle avec la liste des pièces à préparer.</p>
            <ul>
              <li>
                <b>1</b>Vous présentez l'opération et son calendrier
              </li>
              <li>
                <b>2</b>Le cabinet note les garanties à étudier
              </li>
              <li>
                <b>3</b>Vous recevez la liste des pièces par e-mail
              </li>
            </ul>
            <div className="acts">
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
        </div>
      </div>
    </section>
  );
}
