// The sitemap: every page this folder builds, without the 404. A page that draws a collection's items says itself which
// ones it makes, so a draft, or an item with no page of its own, is never listed.
import type { APIRoute } from "astro";

const files = Object.keys(import.meta.glob("./**/*.astro"));
const drawn = import.meta.glob<{ getStaticPaths: () => { params: { slug?: string } }[] | Promise<{ params: { slug?: string } }[]> }>("./*/[[]slug[]].astro");

const pages = files
  .filter((file) => !file.includes("[") && file !== "./404.astro")
  .map((file) => file.slice(1).replace(/index\.astro$/, "").replace(/\.astro$/, "/"));
const items = async () => (await Promise.all(Object.entries(drawn).map(async ([file, load]) =>
  (await (await load()).getStaticPaths()).map((x) => file.slice(1).replace("[slug].astro", `${x.params.slug}/`))))).flat();

export const GET: APIRoute = async ({ site }) => {
  const urls = [...pages, ...await items()].sort().map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
