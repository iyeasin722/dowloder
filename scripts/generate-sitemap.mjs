/**
 * Regenerates public/sitemap.xml from the download catalogue so product URLs
 * never drift out of sync with the data.
 *
 * Usage: node scripts/generate-sitemap.mjs [siteUrl]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const SITE_URL = (process.argv[2] || process.env.SITE_URL || 'https://downloadhub.netlify.app').replace(/\/$/, '');

const source = fs.readFileSync(path.join(root, 'src/data/downloads.ts'), 'utf8');
const catalogue = source.slice(source.indexOf('DOWNLOADS_DATABASE'));

const slugs = [...catalogue.matchAll(/slug: '([^']+)'/g)].map(m => m[1]);
const updated = [...catalogue.matchAll(/updatedDate: '([^']+)'/g)].map(m => m[1]);

const today = new Date().toISOString().split('T')[0];
const newest = updated.slice().sort().pop() || today;

const urls = [
  { loc: `${SITE_URL}/`, lastmod: newest, changefreq: 'daily', priority: '1.0' },
  { loc: `${SITE_URL}/?page=privacy`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
  { loc: `${SITE_URL}/?page=contact`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
  { loc: `${SITE_URL}/?page=dmca`, lastmod: today, changefreq: 'monthly', priority: '0.4' },
  ...slugs.map((slug, i) => ({
    loc: `${SITE_URL}/?app=${slug}`,
    lastmod: updated[i] || today,
    changefreq: 'weekly',
    priority: '0.8'
  }))
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(root, 'public/sitemap.xml'), xml);
console.log(`Wrote public/sitemap.xml with ${urls.length} URLs (base: ${SITE_URL})`);
