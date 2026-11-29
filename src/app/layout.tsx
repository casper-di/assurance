import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@site/styles/globals.css';
import { siteConfig } from '@config/site';
import { brand, contact, legal } from '@content/index';
import { ContactBar, SiteFooter } from '@site/index';
import { ToastProvider } from '@ds/index';
import { JsonLd } from '@lib/seo/JsonLdComponent';
import { organizationLd, websiteLd } from '@lib/seo/jsonld';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: brand.tagline, template: `%s | ${brand.name}` },
  description: brand.description,
  robots: siteConfig.allowIndexing ? undefined : { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: '#1c1c1c', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.lang}>
      <body>
        <a href="#contenu" className="skip-link">Aller au contenu</a>
        <ToastProvider>
          {children}
          <SiteFooter />
          <ContactBar />
        </ToastProvider>
        <JsonLd data={[organizationLd(brand, contact, legal), websiteLd(brand)]} />
      </body>
    </html>
  );
}
