import { getSite } from "../lib/content";

export async function GET() {
  const site = getSite();
  const routes = site.routes.map((route) => route.path);
  const urls = new Set<string>();

  routes.forEach((path) => {
    urls.add(path);
    if (path === "/") {
      urls.add("/es");
    } else {
      urls.add(`/es${path}`);
    }
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${Array.from(urls)
      .map((path) => {
        const loc = `https://${site.domain}${path}`;
        return `  <url><loc>${loc}</loc></url>`;
      })
      .join("\n")}\n` +
    `</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
