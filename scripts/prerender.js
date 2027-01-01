// Runs after `vite build`. Writes a full HTML file for every public page, plus
// 404.html, admin.html, sitemap.xml and robots.txt, into dist/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const { render, getSeo, getJsonLd, indexablePaths, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

// The stylesheet goes inside each page so the first view does not wait for another file
const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) =>
    `<style>${fs.readFileSync(path.join(dist, href), 'utf8')}</style>`);
if (!template.includes('<style>@')  && !template.includes('<style>*')) console.warn('Stylesheet was not inlined');
const HEAD = /<!--seo-start-->[\s\S]*<!--seo-end-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html is missing the seo markers or the empty root div');
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function head(url) {
  const seo = getSeo(url);
  const tags = [`<title>${esc(seo.title)}</title>`];
  if (seo.noindex) {
    tags.push('<meta name="robots" content="noindex" />');
    return tags.join('\n    ');
  }
  const image = `${SITE_URL}/og-image.jpg`;
  tags.push(
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<link rel="canonical" href="${seo.canonical}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Aspire MediaTech Solutions" />',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${seo.canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(getJsonLd(url)).replace(/</g, '\\u003c')}</script>`
  );
  return tags.join('\n    ');
}

function write(file, url, body) {
  const html = template
    .replace(HEAD, () => head(url))
    .replace(ROOT, () => `<div id="root">${body}</div>`);
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

for (const url of indexablePaths) {
  write(url === '/' ? 'index.html' : `${url.slice(1)}.html`, url, render(url));
}
write('404.html', '/404', render('/404'));
write('admin.html', '/admin', '');

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexablePaths
    .map((p) => {
      const post = getSeo(p).post;
      const lastmod = post ? `<lastmod>${post.updated || post.date}</lastmod>` : '';
      return `  <url><loc>${SITE_URL}${p}</loc>${lastmod}</url>`;
    })
    .join('\n')}\n</urlset>\n`
);
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${indexablePaths.length} pages, 404.html, admin.html, sitemap.xml, robots.txt`);
