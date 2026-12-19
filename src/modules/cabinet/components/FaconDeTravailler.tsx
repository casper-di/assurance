import Image from "next/image";

export function FaconDeTravailler() {
  return (
    <section aria-labelledby="h-how" className="sec cb3">
      <div className="shell">
        <div className="grid">
          <div className="pic">
            <Image
              alt="Plan d'architecte bleu déroulé sur une table"
              src="/images/plan-d-architecte-bleu-deroule.jpg"
              width={1280}
              height={774}
            />
          </div>
          <div className="panel">
            <h2 id="h-how" className="big">
              Notre façon de travailler
            </h2>
            <ul>
              <li>
                <i>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </i>
                <div>
                  <h3>Un seul interlocuteur</h3>
                  <p>La même personne suit l'étude, la proposition et la vie du contrat.</p>
                </div>
              </li>
              <li>
                <i>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </i>
                <div>
                  <h3>L'étude avant la proposition</h3>
                  <p>Les garanties sont choisies après lecture du dossier, pas sur catalogue.</p>
                </div>
              </li>
              <li>
                <i>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </i>
                <div>
                  <h3>[Indépendance vis-à-vis des assureurs]</h3>
                  <p>[À confirmer : nombre et nature des partenaires.]</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
