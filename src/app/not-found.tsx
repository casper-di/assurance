import type { Metadata } from "next";
import { NotFoundPage } from "@/modules/introuvable/NotFoundPage";
import { meta } from "@/modules/introuvable/introuvable.content";

export const metadata: Metadata = { title: meta.title, description: meta.description, robots: { index: false } };

export default function NotFound() {
  return <NotFoundPage />;
}
