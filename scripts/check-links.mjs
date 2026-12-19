// Vérifie que chaque lien interne du site répond, que chaque page a un seul H1
// et que ses données structurées sont du JSON valide.
// Usage : lancer le site (npm run build && npm start), puis `node scripts/check-links.mjs`.
const base = process.env.BASE_URL ?? "http://localhost:3000";
const seen = new Set();
const queue = ["/"];
const problems = [];

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(base + path, { redirect: "manual" });
  if (res.status !== 200) {
    problems.push(`${path} → ${res.status}`);
    continue;
  }
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) continue;
  const html = await res.text();
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problems.push(`${path} : ${h1} titres H1`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      JSON.parse(json);
    } catch {
      problems.push(`${path} : JSON-LD invalide`);
    }
  }
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (href.startsWith("/_next") || /\.(png|jpg|svg|ico|webmanifest|css|js)$/.test(href)) continue;
    if (!seen.has(href)) queue.push(href);
  }
}

console.log(`${seen.size} adresses vérifiées.`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Aucun problème.");
