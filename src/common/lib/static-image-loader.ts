/** Export statique : pas d'optimiseur d'images, on sert le fichier d'origine avec le préfixe du site. */
export default function staticImageLoader({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
