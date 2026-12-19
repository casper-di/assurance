import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { garantiesPubliees } from "@/common/content/garanties";
import { buildMetadata, type PageMeta } from "@/common/lib/seo/metadata";
import { DommagesOuvragePage } from "@/modules/dommages-ouvrage/DommagesOuvragePage";
import { meta as doMeta } from "@/modules/dommages-ouvrage/dommages-ouvrage.content";

/** Fiches publiées : une entrée par garantie dont la page est écrite. */
const fiches: Record<string, { Page: ComponentType; meta: PageMeta }> = {
  "dommages-ouvrage": { Page: DommagesOuvragePage, meta: doMeta },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return garantiesPubliees.filter((g) => g.slug in fiches).map((g) => ({ garantie: g.slug }));
}

type Props = { params: Promise<{ garantie: string }> };

export async function generateMetadata({ params }: Props) {
  const fiche = fiches[(await params).garantie];
  return fiche ? buildMetadata(fiche.meta) : {};
}

export default async function Page({ params }: Props) {
  const fiche = fiches[(await params).garantie];
  if (!fiche) notFound();
  return <fiche.Page />;
}
