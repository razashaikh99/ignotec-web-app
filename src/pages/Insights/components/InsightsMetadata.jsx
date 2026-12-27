import { useEffect } from "react";
import { insightPath, insightSchema } from "../../../utils/insightSeo";

export default function InsightsMetadata({ page }) {
    useEffect(() => {
        document.head.querySelectorAll("[data-insight-prerender]").forEach((element) => element.remove());
        const origin = new URL(import.meta.env.VITE_SITE_URL || "https://ignotec.com").origin;
        const url = origin + insightPath(page);
        const cleanup = [];
        const set = (selector, tag, attributes) => {
            let element = document.head.querySelector(selector);
            const existed = Boolean(element);
            if (!element) { element = document.createElement(tag); document.head.append(element); }
            const previous = element.outerHTML;
            Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
            cleanup.push(() => { if (existed) element.outerHTML = previous; else element.remove(); });
        };
        set('meta[name="description"]', "meta", { name: "description", content: page.metaDescription });
        set('link[rel="canonical"]', "link", { rel: "canonical", href: url });
        const tags = { "og:title": `${page.name} | Ignotec`, "og:description": page.metaDescription, "og:type": page.isEntry ? "article" : "website", "og:url": url, "og:image": origin + page.introImage };
        Object.entries(tags).forEach(([property, content]) => set(`meta[property="${property}"]`, "meta", { property, content }));
        set('meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" });
        const schema = document.createElement("script");
        schema.type = "application/ld+json";
        schema.textContent = JSON.stringify(insightSchema(page, origin));
        document.head.append(schema);
        return () => { cleanup.forEach((restore) => restore()); schema.remove(); };
    }, [page]);
    return null;
}
