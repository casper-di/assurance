import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { metiersPublies } from "@/common/content/metiers";
import { buildMetadata, type PageMeta } from "@/common/lib/seo/metadata";
import { PromoteurPage } from "@/modules/promoteur-immobilier/PromoteurPage";
import { meta as promoteurMeta } from "@/modules/promoteur-immobilier/promoteur-immobilier.content";

/** Pages métier publiées. */
const pages: Record<string, { Page: ComponentType; meta: PageMeta }> = {
  "promoteur-immobilier": { Page: PromoteurPage, meta: promoteurMeta },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return metiersPublies.filter((m) => m.slug in pages).map((m) => ({ metier: m.slug }));
}

type Props = { params: Promise<{ metier: string }> };

export async function generateMetadata({ params }: Props) {
  const page = pages[(await params).metier];
  return page ? buildMetadata(page.meta) : {};
}

export default async function Page({ params }: Props) {
  const page = pages[(await params).metier];
  if (!page) notFound();
  return <page.Page />;
}
