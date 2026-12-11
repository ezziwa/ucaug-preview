import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL;
  const isPreview = import.meta.env.PUBLIC_PREVIEW === 'true';
  const origin = site ?? new URL('https://ucaug.org');
  const sitemap = new URL(`${base}sitemap-index.xml`, origin).href;

  const body = isPreview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
