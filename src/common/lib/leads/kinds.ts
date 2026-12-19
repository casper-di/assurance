/** Les types de demandes envoyées par les formulaires du site. */
export const leadKinds = ["etude", "message", "question", "rappel", "liste"] as const;
export type LeadKind = (typeof leadKinds)[number];

/** Texte de la confirmation affichée après un envoi réussi. */
export const confirmations: Record<LeadKind, { title: string; text: string }> = {
  etude: {
    title: "Votre demande est envoyée",
    text: "Elle part directement au cabinet, qui étudie votre dossier et vous recontacte. [Délai à confirmer]",
  },
  message: {
    title: "Votre message est envoyé",
    text: "Il arrive directement à votre interlocuteur, qui vous répond. [Délai à confirmer]",
  },
  question: {
    title: "Votre question est envoyée",
    text: "Elle arrive directement à votre interlocuteur, qui vous répond. [Délai à confirmer]",
  },
  rappel: {
    title: "Votre demande de rappel est envoyée",
    text: "Le cabinet vous rappelle sur le créneau choisi. [Délai à confirmer]",
  },
  liste: { title: "La liste est en route", text: "Elle vous est envoyée par e-mail." },
};
