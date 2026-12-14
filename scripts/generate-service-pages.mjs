import { mkdir, readFile, writeFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { createServer, loadEnv } from "vite";
import { servicePages, servicesOverview } from "../src/config/servicePages.js";
import { servicePath, serviceSchema } from "../src/utils/serviceSeo.js";
import { blogArticles, blogPath } from "../src/config/blogArticles.js";
import { industryPages, industriesOverview } from "../src/config/industryPages.js";
import { industryPath, industrySchema } from "../src/utils/industrySeo.js";
import { aboutPage } from "../src/config/aboutPage.js";
import { aboutPath, aboutSchema } from "../src/utils/aboutSeo.js";

const origin = new URL(process.env.VITE_SITE_URL || loadEnv("production", process.cwd(), "VITE_").VITE_SITE_URL || "https://ignotec.com").origin;
const template = await readFile("dist/index.html", "utf8");
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
function stylesFor(entry, visited = new Set()) {
    if (visited.has(entry)) return [];
    visited.add(entry);
    const chunk = manifest[entry];
    return [...new Set([...(chunk?.css || []), ...(chunk?.imports || []).flatMap((dependency) => stylesFor(dependency, visited))])];
}
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const server = await createServer({ mode: "production", server: { middlewareMode: true, hmr: false }, appType: "custom" });
try {
    // Render the actual shared page rather than maintaining a second HTML template.
    for (const type of [
        { entry: "src/pages/Services/index.jsx", pages: [servicesOverview, ...servicePages], path: servicePath, schema: serviceSchema, prefix: "service", route: "/services", param: "serviceSlug" },
        { entry: "src/pages/Industries/index.jsx", pages: [industriesOverview, ...industryPages], path: industryPath, schema: industrySchema, prefix: "industry", route: "/industries", param: "industrySlug" },
        { entry: "src/pages/About/index.jsx", pages: [aboutPage], path: aboutPath, schema: aboutSchema, prefix: "about", route: "/about" },
    ]) {
    const { default: Page } = await server.ssrLoadModule("/" + type.entry);
    const serviceStyles = stylesFor(type.entry);
    if (!serviceStyles.length) throw new Error(`Page stylesheet missing: ${type.entry}`);
    for (const page of type.pages) {
        const path = type.path(page);
        const url = origin + path;
        const body = renderToString(React.createElement(MemoryRouter, { initialEntries: [path] },
            React.createElement(Routes, null, React.createElement(Route, { path: page.slug ? `${type.route}/:${type.param}` : type.route, element: React.createElement(Page) }))));
        const tags = { "og:title": `${page.name} | Ignotec`, "og:description": page.metaDescription, "og:type": "website", "og:url": url, "og:image": origin + page.introImage };
        const head = serviceStyles.map((file) => `<link data-service-style rel="stylesheet" href="/${escape(file)}">`).join("")
            + `<meta data-service-prerender name="description" content="${escape(page.metaDescription)}"><link data-service-prerender rel="canonical" href="${escape(url)}">`
            + Object.entries(tags).map(([property, content]) => `<meta data-service-prerender property="${property}" content="${escape(content)}">`).join("")
            + '<meta data-service-prerender name="twitter:card" content="summary_large_image">'
            + `<script data-service-prerender type="application/ld+json">${JSON.stringify(type.schema(page, origin)).replace(/</g, "\\u003c")}</script>`;
        const html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(page.name)} | Ignotec</title>`)
            .replace("</head>", head.replaceAll("data-service-prerender", `data-${type.prefix}-prerender`) + "</head>")
            .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
        await mkdir("dist" + path, { recursive: true });
        await writeFile("dist" + path + "/index.html", html);
        // Flat HTML supports extensionless URLs on Vite preview and Vercel cleanUrls.
        await writeFile("dist" + path + ".html", html);
    }
    }
} finally {
    await server.close();
}

const xml = (paths) => '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    + [...new Set(paths)].map((path) => `<url><loc>${escape(origin + path)}</loc></url>`).join("") + "</urlset>";
const servicePaths = [servicesOverview, ...servicePages].map(servicePath);
const industryPaths = [industriesOverview, ...industryPages].map(industryPath);
await writeFile("dist/service-sitemap.xml", xml(servicePaths));
await writeFile("dist/industry-sitemap.xml", xml(industryPaths));
await writeFile("dist/sitemap.xml", xml(["/", "/about", "/contact", "/careers", "/insights/blogs", ...blogArticles.map(blogPath), ...servicePaths, ...industryPaths]));
try { await readFile("dist/robots.txt"); }
catch { await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`); }
console.log(`Generated ${servicePaths.length} service pages, ${industryPaths.length} industry pages and About Ignotec from shared React templates, plus sitemaps`);
