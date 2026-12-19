/** Règles des champs de formulaire, partagées par le navigateur et le serveur. */
export type FieldRule = "text" | "email" | "phone" | "emailOrPhone" | "number" | "select" | "consent";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d .-]{9,}$/;
const NUMBER = /^[\d\s\u00a0.,€]+$/;

export const messages = {
  consent: "Cochez cette case pour que le cabinet puisse traiter votre demande.",
  select: "Choisissez une option dans la liste.",
  required: "Ce champ est nécessaire pour traiter votre demande.",
  email: "Indiquez une adresse e-mail valide, par exemple nom@societe.fr.",
  emailOrPhone: "Indiquez une adresse e-mail ou un numéro de téléphone valide.",
  phone: "Indiquez un numéro de téléphone, par exemple 06 12 34 56 78.",
  number: "Indiquez un nombre, par exemple 4 500 000.",
  pick: "Choisissez au moins une garantie, ou « Je ne sais pas encore ».",
} as const;

/** Renvoie le message d'erreur d'une valeur, ou "" si elle est valide. */
export function checkValue(value: string, rule: FieldRule, required: boolean): string {
  const v = value.trim();
  if (rule === "consent") return required && v !== "on" && v !== "true" ? messages.consent : "";
  if (!v) return required ? (rule === "select" ? messages.select : messages.required) : "";
  switch (rule) {
    case "email":
      return EMAIL.test(v) ? "" : messages.email;
    case "emailOrPhone":
      return EMAIL.test(v) || PHONE.test(v) ? "" : messages.emailOrPhone;
    case "phone":
      return PHONE.test(v) ? "" : messages.phone;
    case "number":
      return NUMBER.test(v) ? "" : messages.number;
    default:
      return "";
  }
}

export const summaryText = (count: number) =>
  count === 1 ? "Un champ est à corriger avant l’envoi." : `${count} champs sont à corriger avant l’envoi.`;
