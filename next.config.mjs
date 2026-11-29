/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages ne peut servir que des fichiers statiques.
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  reactStrictMode: true,
  poweredByHeader: false,
  // L'optimiseur d'images Next.js nécessite un serveur Node, absent sur Pages.
  images: { unoptimized: true, formats: ['image/avif', 'image/webp'], qualities: [75, 90] },
};

export default nextConfig;
