// Parcourt le site lancé (npm run start) et vérifie que chaque lien interne répond 200.
// Usage : BASE_URL=http://localhost:3000 node scripts/check-links.mjs
const BASE = process.env.BASE_URL ?? 'http://localhost:3000';
const seen = new Set(['/']);
const queue = ['/'];
const broken = [];
while (queue.length) {
  const path = queue.shift();
  const res = await fetch(BASE + path, { redirect: 'manual' });
  if (res.status !== 200) { broken.push(`${res.status} ${path}`); continue; }
  if (!res.headers.get('content-type')?.includes('text/html')) continue;
  const html = await res.text();
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (href.startsWith('/_next') || /\.(css|js|png|jpg|svg|ico|woff2?)$/.test(href) || seen.has(href)) continue;
    seen.add(href); queue.push(href);
  }
}
for (const extra of ['/sitemap.xml', '/robots.txt', '/llms.txt']) {
  const r = await fetch(BASE + extra); if (r.status !== 200) broken.push(`${r.status} ${extra}`);
}
console.log(`${seen.size} pages parcourues.`);
if (broken.length) { console.error('Liens cassés :\n' + broken.join('\n')); process.exit(1); }
console.log('✓ Aucun lien interne cassé.');
