/** Insère un ou plusieurs blocs JSON-LD. Les objets null sont ignorés. */
export function JsonLd({ data }: { data: object | null | Array<object | null> }) {
  const list = (Array.isArray(data) ? data : [data]).filter(Boolean);
  if (!list.length) return null;
  const json = JSON.stringify(list.length === 1 ? list[0] : list, (_k, v) => (v === undefined || v === '' ? undefined : v));
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }} />;
}
