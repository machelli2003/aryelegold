import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { seo, type SeoPath } from "@/config/seo";
import { site } from "@/config/site";

const base = import.meta.env.VITE_SITE_URL || "https://example.com";
function tag(selector: string, make: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) { el = make(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}
const meta = (key: "name" | "property", v: string) => () => { const m = document.createElement("meta"); m.setAttribute(key, v); return m; };

export function useSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const known = seo[(pathname.replace(/\/$/, "") || "/") as SeoPath];
    const page = known ?? { title: `Page not found | ${site.name}`, description: seo["/"].description };
    const url = base + pathname;
    const live = import.meta.env.VITE_SITE_LIVE === "true" && !!known;
    document.title = page.title;
    tag('meta[name="description"]', meta("name", "description"), "content", page.description);
    tag('meta[name="robots"]', meta("name", "robots"), "content", live ? "index,follow" : "noindex,nofollow");
    tag('meta[property="og:title"]', meta("property", "og:title"), "content", page.title);
    tag('meta[property="og:description"]', meta("property", "og:description"), "content", page.description);
    tag('meta[property="og:url"]', meta("property", "og:url"), "content", url);
    tag('link[rel="canonical"]', () => { const l = document.createElement("link"); l.rel = "canonical"; return l; }, "href", url);
    // Structured data carries only publicly listed facts.
    let ld = document.getElementById("ld") as HTMLScriptElement | null;
    if (!ld) { ld = document.createElement("script"); ld.id = "ld"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "LodgingBusiness", name: site.name, url: base, telephone: `+${site.phone}`,
      address: { "@type": "PostalAddress", addressLocality: site.location.town, addressRegion: site.location.region, addressCountry: "GH" },
    });
  }, [pathname]);
}
