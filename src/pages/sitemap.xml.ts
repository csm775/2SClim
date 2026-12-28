import type { APIRoute } from 'astro';

// Pages publiques à faire connaître à Google (merci et 404 sont exclues)
const pages = ['/', '/climatisation', '/services', '/realisations', '/contact', '/mentions-legales'];

export const GET: APIRoute = ({ site }) => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map((p) => `  <url><loc>${new URL(p === '/' ? p : `${p}/`, site)}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
