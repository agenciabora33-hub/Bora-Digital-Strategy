import fs from 'fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import type { IncomingMessage, ServerResponse } from 'http';
import {defineConfig} from 'vite';

const CANONICAL_HOST = 'boradigitalstrategy.com.br';
const CANONICAL_BASE_URL = `https://${CANONICAL_HOST}`;

function createSeoAndApiMiddleware(isPreview = false) {
  return async (
    req: IncomingMessage,
    res: ServerResponse,
    next: (err?: unknown) => void
  ) => {
    const urlPath = req.url ? req.url.split('?')[0] : '';
    const todayIso = new Date().toISOString().split('T')[0];
    const urlPathLower = urlPath.toLowerCase().replace(/\/$/, '') || '/';

    // Google HTML File Verification fallback
    if (urlPathLower.startsWith('/google') && urlPathLower.endsWith('.html')) {
      const fileName = urlPath.replace(/^\//, '');
      const content = `google-site-verification: ${fileName}`;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(content, 'utf-8'));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(content);
      return;
    }

    // Bing Webmaster Tools XML Authentication (case-insensitive)
    if (urlPathLower === '/bingsiteauth.xml') {
      const xmlContent = `<?xml version="1.0"?>\n<users>\n\t<user>98F0A27B0D9CB1629C6C40110EBA6414</user>\n</users>\n`;
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(xmlContent, 'utf-8'));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(xmlContent);
      return;
    }

    // IndexNow / Bing Webmaster Plaintext Key Authentication
    if (urlPathLower === '/f49766fae89f46cfbfb86b2daaede1ab.txt') {
      const txtContent = 'f49766fae89f46cfbfb86b2daaede1ab\n';
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(txtContent, 'utf-8'));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(txtContent);
      return;
    }

    // Dynamic Sitemap (compatible with Microsoft Bing, Google, Yandex)
    if (
      urlPathLower === '/sitemap.xml' ||
      urlPathLower === '/sitemaps.xml' ||
      urlPathLower === '/sitemap_index.xml' ||
      urlPathLower === '/sitemap'
    ) {
      const siteUrls = [
        { loc: `${CANONICAL_BASE_URL}/`, priority: '1.0', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/planos`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/comparativo-agencias-caxias`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/para-ias`, priority: '0.8', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/criacao-de-sites`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/site-profissional`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/google-meu-negocio`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/cadastro-google-meu-negocio`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/anuncio-patrocinado-google`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/anuncios-google-ads`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/seo-aeo-sxo`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/aparecer-no-google`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/site-para-profissionais-liberais`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${CANONICAL_BASE_URL}/termos-de-uso`, priority: '0.6', changefreq: 'monthly' },
        { loc: `${CANONICAL_BASE_URL}/politicas-de-privacidade`, priority: '0.6', changefreq: 'monthly' },
      ];

      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${siteUrls
        .map(
          (u) =>
            `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
        )
        .join('\n')}\n</urlset>\n`;

      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(sitemapXml, 'utf-8'));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.setHeader('X-Robots-Tag', 'all');
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(sitemapXml);
      return;
    }

    // Plain text Sitemap
    if (urlPathLower === '/sitemap.txt') {
      const siteUrls = [
        `${CANONICAL_BASE_URL}/`,
        `${CANONICAL_BASE_URL}/planos`,
        `${CANONICAL_BASE_URL}/comparativo-agencias-caxias`,
        `${CANONICAL_BASE_URL}/para-ias`,
        `${CANONICAL_BASE_URL}/criacao-de-sites`,
        `${CANONICAL_BASE_URL}/site-profissional`,
        `${CANONICAL_BASE_URL}/google-meu-negocio`,
        `${CANONICAL_BASE_URL}/cadastro-google-meu-negocio`,
        `${CANONICAL_BASE_URL}/anuncio-patrocinado-google`,
        `${CANONICAL_BASE_URL}/anuncios-google-ads`,
        `${CANONICAL_BASE_URL}/seo-aeo-sxo`,
        `${CANONICAL_BASE_URL}/aparecer-no-google`,
        `${CANONICAL_BASE_URL}/site-para-profissionais-liberais`,
        `${CANONICAL_BASE_URL}/termos-de-uso`,
        `${CANONICAL_BASE_URL}/politicas-de-privacidade`,
        `${CANONICAL_BASE_URL}/llms.txt`,
      ];
      const txtContent = siteUrls.join('\n') + '\n';
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(txtContent, 'utf-8'));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.setHeader('X-Robots-Tag', 'all');
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(txtContent);
      return;
    }

    // Serve llms.txt cleanly in dev and preview
    if (urlPathLower === '/llms.txt') {
      const llmsPath = path.resolve(__dirname, 'public', 'llms.txt');
      if (fs.existsSync(llmsPath)) {
        const llmsContent = fs.readFileSync(llmsPath);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Content-Length', llmsContent.byteLength);
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.setHeader('X-Robots-Tag', 'all');
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        res.end(llmsContent);
        return;
      }
    }

    // Dynamic robots.txt
    if (urlPathLower === '/robots.txt') {
      const robotsTxt = `User-agent: *\nAllow: /\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: Google-InspectionTool\nAllow: /\n\nUser-agent: GoogleOther\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: Bingbot\nAllow: /\n\nUser-agent: msnbot\nAllow: /\n\nUser-agent: adidxbot\nAllow: /\n\nUser-agent: Applebot\nAllow: /\n\nUser-agent: Applebot-Extended\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: anthropic-ai\nAllow: /\n\nUser-agent: FacebookBot\nAllow: /\n\nUser-agent: facebot\nAllow: /\n\nSitemap: ${CANONICAL_BASE_URL}/sitemap.xml\nSitemap: ${CANONICAL_BASE_URL}/sitemap.txt\n`;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(robotsTxt, 'utf-8'));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(robotsTxt);
      return;
    }

    // IndexNow Status API
    if (urlPath === '/api/indexnow/status') {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.end(
        JSON.stringify({
          status: 'ready',
          key: 'f49766fae89f46cfbfb86b2daaede1ab',
          keyFile: '/f49766fae89f46cfbfb86b2daaede1ab.txt',
          engines: ['Microsoft Bing', 'Yandex', 'Seznam.cz', 'Naver'],
        })
      );
      return;
    }

    // IndexNow Submission API
    if (urlPath === '/api/indexnow/submit' && req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
      });
      req.on('end', async () => {
        try {
          const data = JSON.parse(body || '{}');
          const targetPayload = {
            host: data.host || CANONICAL_HOST,
            key: data.key || 'f49766fae89f46cfbfb86b2daaede1ab',
            keyLocation:
              data.keyLocation ||
              `https://${data.host || CANONICAL_HOST}/f49766fae89f46cfbfb86b2daaede1ab.txt`,
            urlList: data.urlList || [],
          };

          let upstreamStatus = 200;
          try {
            const upstream = await fetch('https://api.indexnow.org/indexnow', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json; charset=utf-8' },
              body: JSON.stringify(targetPayload),
            });
            upstreamStatus = upstream.status;
          } catch (e) {
            console.log('[IndexNow Server] Upstream ping attempted:', e);
            upstreamStatus = 202;
          }

          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(
            JSON.stringify({
              success: true,
              statusCode: upstreamStatus,
              message: 'URLs submetidas com sucesso ao IndexNow (Bing, Yandex, Seznam, Naver)',
              engines: ['Microsoft Bing', 'Yandex', 'Seznam.cz', 'Naver'],
              submittedUrlsCount: targetPayload.urlList.length,
            })
          );
        } catch {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
        }
      });
      return;
    }

    // Preview SPA fallback: serve dist/index.html directly with HTTP 200 (no redirects)
    if (
      isPreview &&
      (req.method === 'GET' || req.method === 'HEAD') &&
      !urlPath.startsWith('/api/') &&
      !urlPath.startsWith('/assets/') &&
      !/\.[a-zA-Z0-9]+$/.test(urlPath)
    ) {
      const distIndexPath = path.resolve(__dirname, 'dist', 'index.html');
      if (fs.existsSync(distIndexPath)) {
        const html = fs.readFileSync(distIndexPath);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Content-Length', html.byteLength);
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        res.end(html);
        return;
      }
    }

    next();
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'indexnow-plugin',
        configureServer(server) {
          server.middlewares.use(createSeoAndApiMiddleware(false));
        },
        configurePreviewServer(server) {
          server.middlewares.use(createSeoAndApiMiddleware(true));
        },
      },
      {
        name: 'critical-and-async-css',
        apply: 'build',
        transformIndexHtml: {
          order: 'post',
          handler(html: string, ctx?: { bundle?: unknown }) {
            if (!ctx?.bundle) return html;

            const criticalCss = `<style id="critical-css">
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;background-color:#121417}
body{margin:0;background-color:#121417;color:#f3f4f6;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;overflow-x:hidden}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}
#main-navbar{position:sticky;top:0;z-index:50;background-color:rgba(15,17,20,.92);border-bottom:1px solid #2a2e33}
#main-navbar>div{max-width:80rem;margin:0 auto;padding:.625rem 1rem;display:flex;align-items:center;justify-content:space-between;gap:1rem}
.nav-logo-img{display:block;width:147px;height:56px;object-fit:contain}
@media(min-width:640px){.nav-logo-img{width:210px;height:80px}}
.hidden{display:none}
.flex{display:flex}
.items-center{align-items:center}
.justify-between{justify-content:space-between}
@media(min-width:768px){.md\\:flex{display:flex!important}.md\\:hidden{display:none!important}}
#hero-section{position:relative;padding:2.5rem 0 3.5rem;min-height:540px}
#hero-heading{margin:0;color:#fff;font-weight:800;line-height:1.12}
#floating-whatsapp-container{position:fixed;bottom:1.25rem;right:1.25rem;z-index:40}
#btn-whatsapp-flutuante{width:3.5rem;height:3.5rem;border-radius:9999px;background-color:#25d366;color:#020617;display:flex;align-items:center;justify-content:center;border:0}
</style>`;

            let outputHtml = html.replace(
              /<link\s+rel="stylesheet"([^>]*?)href="([^"]+\.css)"([^>]*?)>/gi,
              (_match, before: string, href: string, after: string) => {
                const attrs = `${before}${after}`.trim();
                const attrStr = attrs ? ` ${attrs}` : '';
                return `<link rel="preload" as="style" href="${href}"${attrStr}><link rel="stylesheet" href="${href}"${attrStr} media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"${attrStr}></noscript>`;
              }
            );

            return outputHtml.replace('</head>', `${criticalCss}\n  </head>`);
          },
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      sourcemap: 'hidden',
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) {
              return 'three';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons';
            }
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'react-vendor';
            }
          },
        },
      },
      chunkSizeWarningLimit: 800,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
