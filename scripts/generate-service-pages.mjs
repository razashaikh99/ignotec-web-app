import { mkdir, readFile, writeFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { createServer, loadEnv } from "vite";
import { servicePages, servicesOverview } from "../src/config/servicePages.js";
import { servicePath, serviceSchema } from "../src/utils/serviceSeo.js";
import { blogArticles, blogPath } from "../src/config/blogArticles.js";

const origin = new URL(process.env.VITE_SITE_URL || loadEnv("production", process.cwd(), "VITE_").VITE_SITE_URL || "https://ignotec.com").origin;
const template = await readFile("dist/index.html", "utf8");
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
const serviceStyles = manifest["src/pages/Services/index.jsx"]?.css || [];
if (!serviceStyles.length) throw new Error("Service-page stylesheet missing from the build manifest");
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const server = await createServer({ mode: "production", server: { middlewareMode: true, hmr: false }, appType: "custom" });
try {
    // Render the actual shared page rather than maintaining a second HTML template.
    const { default: ServicePage } = await server.ssrLoadModule("/src/pages/Services/index.jsx");
    for (const page of [servicesOverview, ...servicePages]) {
        const path = servicePath(page);
        const url = origin + path;
        const body = renderToString(React.createElement(MemoryRouter, { initialEntries: [path] },
            React.createElement(Routes, null, React.createElement(Route, { path: page.slug ? "/services/:serviceSlug" : "/services", element: React.createElement(ServicePage) }))));
        const tags = { "og:title": `${page.name} | Ignotec`, "og:description": page.metaDescription, "og:type": "website", "og:url": url, "og:image": origin + page.introImage };
        const head = serviceStyles.map((file) => `<link data-service-style rel="stylesheet" href="/${escape(file)}">`).join("")
            + `<meta data-service-prerender name="description" content="${escape(page.metaDescription)}"><link data-service-prerender rel="canonical" href="${escape(url)}">`
            + Object.entries(tags).map(([property, content]) => `<meta data-service-prerender property="${property}" content="${escape(content)}">`).join("")
            + '<meta data-service-prerender name="twitter:card" content="summary_large_image">'
            + `<script data-service-prerender type="application/ld+json">${JSON.stringify(serviceSchema(page, origin)).replace(/</g, "\\u003c")}</script>`;
        const html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(page.name)} | Ignotec</title>`)
            .replace("</head>", head + "</head>")
            .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
        await mkdir("dist" + path, { recursive: true });
        await writeFile("dist" + path + "/index.html", html);
        // Flat HTML supports extensionless URLs on Vite preview and Vercel cleanUrls.
        await writeFile("dist" + path + ".html", html);
    }
} finally {
    await server.close();
}

const xml = (paths) => '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    + [...new Set(paths)].map((path) => `<url><loc>${escape(origin + path)}</loc></url>`).join("") + "</urlset>";
const servicePaths = [servicesOverview, ...servicePages].map(servicePath);
await writeFile("dist/service-sitemap.xml", xml(servicePaths));
await writeFile("dist/sitemap.xml", xml(["/", "/contact", "/careers", "/insights/blogs", ...blogArticles.map(blogPath), ...servicePaths]));
try { await readFile("dist/robots.txt"); }
catch { await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`); }
console.log(`Generated ${servicePaths.length} service pages from the shared React template, service-sitemap.xml and sitemap.xml`);
