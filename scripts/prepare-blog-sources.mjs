// Editorial preparation only. This script never runs as part of the app/build.
import { readFile, writeFile, mkdir } from "node:fs/promises";
const resources = JSON.parse((await readFile("src/config/blogResources.json", "utf8")).replace(/^\uFEFF/, ""));
const decode = (value) => value.replace(/&#(x[0-9a-f]+|\d+);/gi, (_, code) => String.fromCodePoint(code[0].toLowerCase() === "x" ? parseInt(code.slice(1), 16) : Number(code))).replace(/&(?:amp|lt|gt|quot|apos|nbsp|rsquo|lsquo|rdquo|ldquo|ndash|mdash|hellip);/g, entity => ({ "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'", "&nbsp;": " ", "&rsquo;": "'", "&lsquo;": "'", "&rdquo;": '"', "&ldquo;": '"', "&ndash;": "-", "&mdash;": "-", "&hellip;": "..." })[entity]);
const strip = html => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
await mkdir(".tmp-blog-sources", { recursive: true });
const sources = [];
for (const host of ["expando.com.pk", "digitalminds.pk", "digitalmarketingagency.com.pk"]) {
    let page = 1;
    let totalPages = 1;
    do {
        const response = await fetch(`https://${host}/wp-json/wp/v2/posts?per_page=100&page=${page}&_embed=wp:featuredmedia`);
        if (!response.ok) throw new Error(`${host}: ${response.status}`);
        totalPages = Number(response.headers.get("x-wp-totalpages") || 1);
        for (const post of await response.json()) {
            const record = resources.find(item => new URL(item.sourceUrl).hostname.replace(/^www\./, "") === host && Number(item.id.match(/\d+$/)[0]) === post.id);
            if (!record) continue;
            const html = post.content.rendered;
            const media = post._embedded?.["wp:featuredmedia"]?.[0];
            const sizes = Object.values(media?.media_details?.sizes || {}).filter(size => size.width >= 900 && size.width <= 1600).sort((a, b) => a.width - b.width);
            sources.push({
                ...record,
                slug: `${host.split(".")[0]}-${post.slug}`,
                headings: [...html.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi)].map(match => strip(match[1])).filter(Boolean).slice(0, 16),
                paragraphs: [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(match => strip(match[1])).filter(p => p.length > 80).slice(0, 5),
                excerpt: strip(post.excerpt.rendered),
                imageUrl: sizes[0]?.source_url || media?.source_url || null,
                imageAlt: media?.alt_text || null,
            });
        }
        page++;
    } while (page <= totalPages);
    console.log(host, sources.filter(item => item.sourceUrl.includes(host)).length);
}
await writeFile(".tmp-blog-sources/review.json", JSON.stringify(sources, null, 2));
console.log("Saved", sources.length, "source records for editorial review");
