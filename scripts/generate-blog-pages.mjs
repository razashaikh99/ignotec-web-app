import { readFile, writeFile, mkdir } from "node:fs/promises";
import { blogArticles, blogPath, getBlogArticle } from "../src/config/blogArticles.js";
import { blogDescription, blogSchema } from "../src/utils/blogSeo.js";
const origin = new URL(process.env.VITE_SITE_URL || "https://ignotec.com").origin;
const template = await readFile("dist/index.html", "utf8");
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const base = "/insights/blogs";
const paragraphs = (items) => items.map((text) => `<p>${escape(text)}</p>`).join("");
const list = (items) => `<ul>${items.map((text) => `<li>${escape(text)}</li>`).join("")}</ul>`;
async function page(path, title, description, body, schema, image) {
    const canonical = origin + path;
    const tags = {
        "og:title": title, "og:description": description, "og:url": canonical,
        "og:type": image ? "article" : "website", ...(image ? { "og:image": origin + image } : {}),
    };
    const metadata = `<meta data-blog-prerender name="description" content="${escape(description)}"><link data-blog-prerender rel="canonical" href="${escape(canonical)}">`
        + Object.entries(tags).map(([property, content]) => `<meta data-blog-prerender property="${property}" content="${escape(content)}">`).join("")
        + `<script data-blog-prerender type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`;
    const html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`)
        .replace("</head>", metadata + "</head>")
        .replace('<div id="root"></div>', `<div id="root"><main style="max-width:1000px;margin:5rem auto;padding:2rem;font-family:Arial,sans-serif;line-height:1.8">${body}</main></div>`);
    await mkdir("dist" + path, { recursive: true });
    await writeFile("dist" + path + "/index.html", html);
    await writeFile("dist" + path + ".html", html);
}
for (const article of blogArticles) {
    const source = article.kind === "brief" ? `<aside><h2>Ignotec editorial summary</h2><p>Source: ${escape(article.sourceName)}. Original publication: <time datetime="${article.sourcePublishedAt}">${article.sourcePublishedAt}</time>. A source-based overview with Ignotec's practical perspective.</p></aside>` : "";
    const related = article.relatedGuideSlug ? getBlogArticle(article.relatedGuideSlug) : null;
    const body = `<a href="${base}">All articles</a><p>${escape(article.topic)} | ${article.kind === "brief" ? "Industry brief" : "Ignotec guide"}</p><h1>${escape(article.title)}</h1>`
        + `<figure><img src="${escape(article.image)}" alt="${escape(article.imageAlt)}" width="1200" height="750" style="width:100%;height:auto;object-fit:contain"><figcaption>Image: ${escape(article.imageCredit)}</figcaption></figure>`
        + source + `<h2>${article.kind === "brief" ? "Article overview" : "The starting point"}</h2><p>${escape(article.intro)}</p>`
        + article.sections.map((section) => `<section><h2>${escape(section.heading)}</h2>${paragraphs(section.paragraphs)}</section>`).join("")
        + (article.checklist.length ? `<h2>Practical next steps</h2>${list(article.checklist)}` : "")
        + (article.faqs.length ? `<h2>Frequently asked questions</h2>${article.faqs.map((faq) => `<h3>${escape(faq.question)}</h3><p>${escape(faq.answer)}</p>`).join("")}` : "")
        + (related ? `<h2>Go deeper with Ignotec</h2><a href="${blogPath(related)}">${escape(related.title)}</a><p>${escape(related.excerpt)}</p>` : "")
        + (article.sources.length ? `<h2>Further reading</h2>${article.sources.map((url) => `<p><a href="${escape(url)}">Google Search documentation</a></p>`).join("")}` : "")
        + '<p><a href="/contact">Contact Ignotec</a></p>';
    await page(blogPath(article), article.title + " | Ignotec", blogDescription(article), body, blogSchema(article, origin), article.image);
}
const title = "Technology, SEO, AEO & GEO Insights | Ignotec";
const description = "Explore Ignotec guides and industry briefs on software engineering, SEO, AEO, GEO, AI automation, digital commerce and managed IT.";
await page(base, title, description,
    `<h1>Ignotec guides & industry reading</h1><p>${description}</p>`
    + blogArticles.map((article) => `<article><a href="${blogPath(article)}"><img src="${article.image}" alt="${escape(article.imageAlt)}" width="360" height="225" loading="lazy"><h2>${escape(article.title)}</h2></a><p>${article.kind === "brief" ? "Industry brief | Source: " : "Guide by "}${escape(article.sourceName)}</p><p>${escape(article.excerpt)}</p></article>`).join(""),
    { "@context": "https://schema.org", "@type": "Blog", name: title, description, url: origin + base });
const paths = [base, ...blogArticles.map(blogPath)];
await writeFile("dist/blog-sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + paths.map((path) => `<url><loc>${escape(origin + path)}</loc></url>`).join("") + "</urlset>");
console.log(`Generated ${paths.length} crawlable blog pages and blog-sitemap.xml`);
