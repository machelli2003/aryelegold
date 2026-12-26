import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { seo } from "./src/config/seo";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Writes one HTML file per route with its own meta tags, plus sitemap.xml and robots.txt. */
function pages(siteUrl: string, live: boolean): Plugin {
  return {
    name: "aryele-pages",
    apply: "build",
    closeBundle() {
      const dist = resolve("dist");
      const template = readFileSync(resolve(dist, "index.html"), "utf8");
      for (const [path, { title, description }] of Object.entries(seo)) {
        const url = siteUrl + (path === "/" ? "/" : path);
        const tags = [
          `<meta name="description" content="${esc(description)}" />`,
          `<meta name="robots" content="${live ? "index,follow" : "noindex,nofollow"}" />`,
          `<link rel="canonical" href="${url}" />`,
          `<meta property="og:type" content="website" />`,
          `<meta property="og:site_name" content="Aryele Gold Guesthouse" />`,
          `<meta property="og:title" content="${esc(title)}" />`,
          `<meta property="og:description" content="${esc(description)}" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:image" content="${siteUrl}/og.jpg" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
        ].join("\n    ");
        const html = template.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`).replace("<!--seo-->", tags);
        const dir = path === "/" ? dist : resolve(dist, path.slice(1));
        mkdirSync(dir, { recursive: true });
        writeFileSync(resolve(dir, "index.html"), html);
      }
      const urls = Object.keys(seo).map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join("\n");
      writeFileSync(resolve(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const single = mode === "single";
  // On Vercel the live address is picked up by itself. VITE_SITE_URL overrides it, for example with a custom domain.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = (env.VITE_SITE_URL || (vercel ? `https://${vercel}` : "https://example.com")).replace(/\/$/, "");
  return {
    define: { "import.meta.env.VITE_SITE_URL": JSON.stringify(siteUrl) },
    resolve: { alias: { "@": resolve("src") } },
    plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile()] : [pages(siteUrl, env.VITE_SITE_LIVE === "true")])],
    build: { outDir: single ? "dist-preview" : "dist", ...(single ? { assetsInlineLimit: 1e8, copyPublicDir: false } : {}) },
  };
});
