import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Load blog posts by reading the TypeScript data file or regex extraction
const blogPostsFilePath = path.join(rootDir, 'src', 'data', 'blogPosts.ts');
const blogFileContent = fs.readFileSync(blogPostsFilePath, 'utf8');

// Extract slugs and updated dates
const slugMatches = [...blogFileContent.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
const uniqueSlugs = [...new Set(slugMatches)];

const BASE_URL = 'https://lputradelearn.vercel.app';
const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'daily', lastmod: '2026-09-08' },
  { path: '/about', priority: '0.8', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/learn', priority: '0.9', changefreq: 'weekly', lastmod: '2026-09-08' },
  { path: '/learn/trading-basics', priority: '0.85', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/learn/candlesticks', priority: '0.85', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/learn/technical-analysis', priority: '0.85', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/learn/risk-management', priority: '0.85', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/learn/trading-psychology', priority: '0.85', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/chart-training-guide', priority: '0.8', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/paper-trading-guide', priority: '0.8', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/faq', priority: '0.7', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly', lastmod: '2026-09-08' },
  { path: '/blog', priority: '0.9', changefreq: 'weekly', lastmod: '2026-09-08' }
];

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

for (const route of STATIC_ROUTES) {
  xml += `  <url>\n    <loc>${BASE_URL}${route.path}</loc>\n    <lastmod>${route.lastmod}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>\n`;
}

for (const slug of uniqueSlugs) {
  xml += `  <url>\n    <loc>${BASE_URL}/blog/${slug}</loc>\n    <lastmod>2026-09-08</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
}

xml += `</urlset>\n`;

const sitemapDest = path.join(rootDir, 'public', 'sitemap.xml');
fs.writeFileSync(sitemapDest, xml, 'utf8');
console.log(`Generated ${sitemapDest} with ${STATIC_ROUTES.length + uniqueSlugs.length} URLs.`);
