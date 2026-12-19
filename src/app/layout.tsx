import "@fontsource/montserrat/300.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/400-italic.css";
import "@/common/styles/base.css";
import "@/common/styles/interactions.css";
import "@/common/styles/global.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { basePath, site } from "@/common/config/site";
import { JsonLd } from "@/common/layout/JsonLd";
import { organizationJsonLd } from "@/common/lib/seo/jsonld";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: "image/svg+xml" },
      { url: `${basePath}/icon-192.png`, sizes: "192x192" },
    ],
    apple: `${basePath}/apple-touch-icon.png`,
  },
  manifest: `${basePath}/site.webmanifest`,
};

export const viewport: Viewport = { themeColor: "#002934" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // « js » : les animations d'entrée ne masquent rien quand JavaScript est coupé.
    <html lang="fr" className="js">
      <body>
        <a className="skip" href="#contenu">
          Aller au contenu
        </a>
        {children}
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
