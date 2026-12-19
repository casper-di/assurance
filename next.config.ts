import type { NextConfig } from "next";
import { legacyRedirects } from "./src/common/config/routes";

const common: NextConfig = { reactStrictMode: true, poweredByHeader: false };

/** GitHub Pages : fichiers statiques dans out/, sans route serveur, redirection ni en-tête. */
const staticConfig: NextConfig = {
  ...common,
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { loader: "custom", loaderFile: "./src/common/lib/static-image-loader.ts" },
};

/** Hébergement avec serveur (Vercel, npm start). */
const serverConfig: NextConfig = {
  ...common,
  // Les routes « route.server.ts » n'existent que dans ce mode.
  pageExtensions: ["server.ts", "tsx", "ts"],
  images: { formats: ["image/avif", "image/webp"] },
  /** Les anciennes adresses .html du prototype renvoient (301) vers les nouvelles. */
  async redirects() {
    return Object.entries(legacyRedirects).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" ? staticConfig : serverConfig;
