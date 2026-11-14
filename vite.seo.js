import { INDEXABLE_PAGES, SITE_NAME } from './src/config/site.js';
import { recipes } from './src/data/recipes.js';

const xmlEscape = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

const createSitemap = (siteUrl) => {
  const paths = [
    ...INDEXABLE_PAGES.map(({ path }) => path),
    ...recipes
      .filter((recipe) => recipe.title && recipe.description && recipe.image)
      .map((recipe) => `/recipes/${recipe.slug || recipe.id}`),
  ];
  const entries = [...new Set(paths)].map((path) => (
    `  <url><loc>${xmlEscape(new URL(path, `${siteUrl}/`).toString())}</loc></url>`
  ));

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
};

const createRobots = (siteUrl) => [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n');

const escapeHtmlAttribute = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

export const seoPlugin = ({ siteUrl, verificationToken }) => ({
  name: 'bhojeyora-seo',
  transformIndexHtml(html) {
    const verificationTag = verificationToken
      ? `<meta name="google-site-verification" content="${escapeHtmlAttribute(verificationToken)}" />`
      : '';
    return html.replace('<!-- GOOGLE_SEARCH_CONSOLE_VERIFICATION -->', verificationTag);
  },
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const requestPath = request.url?.split('?')[0];
      if (requestPath !== '/robots.txt' && requestPath !== '/sitemap.xml') {
        next();
        return;
      }

      const isSitemap = requestPath === '/sitemap.xml';
      response.setHeader(
        'Content-Type',
        isSitemap ? 'application/xml; charset=utf-8' : 'text/plain; charset=utf-8',
      );
      response.end(isSitemap ? createSitemap(siteUrl) : createRobots(siteUrl));
    });
  },
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: createSitemap(siteUrl),
    });
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: createRobots(siteUrl),
    });
  },
});

export { createRobots, createSitemap };
