import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { startupMenuGroups } from "../src/config/startupMenu.js";
import { startupPages, startupOverview, getStartupPage, getStartupInsights } from "../src/config/startupPages.js";
import { serviceTechnologies } from "../src/config/servicePageShared.js";
import { startupPath, startupSchema } from "../src/utils/startupSeo.js";

const origin = "https://ignotec.com";
test("Startup Enablement covers both five-item navigation groups with complete distinct content", () => {
    assert.equal(startupMenuGroups.length, 2);
    assert.ok(startupMenuGroups.every((group) => group.items.length === 5));
    assert.equal(startupPages.length, 10);
    assert.deepEqual(new Set(startupMenuGroups.flatMap((group) => group.items.map(([, path]) => path))), new Set(startupPages.map(startupPath)));
    assert.equal(new Set(startupPages.map((page) => page.metaDescription)).size, 10);
    assert.equal(new Set(startupPages.map((page) => page.heroLines.join(" "))).size, 10);
    assert.equal(new Set(startupPages.map((page) => page.introImage + page.storyImage)).size, 10);
    for (const [name, path] of startupMenuGroups.flatMap((group) => group.items)) {
        const page = getStartupPage(path.split("/").pop());
        assert.equal(page.name, name);
        assert.ok(page.metaDescription.length <= 170);
        assert.ok(page.summary.length > 180);
        assert.equal(page.offerings.length, 5);
        assert.equal(page.faqs.length, 3);
        assert.ok(page.technologies.every((key) => serviceTechnologies[key]));
        const insights = getStartupInsights(page);
        assert.equal(insights.length, 3);
        assert.equal(new Set(insights.map((insight) => insight.image)).size, 3);
    }
    assert.equal(getStartupPage("missing-startup-capability"), undefined);
});

test("all eleven Startup pages render readable HTML, local imagery and matching schema", async () => {
    const files = new Set();
    for (const page of [startupOverview, ...startupPages]) {
        const route = startupPath(page);
        const html = await readFile("dist" + route + ".html", "utf8");
        assert.equal(await readFile("dist" + route + "/index.html", "utf8"), html);
        assert.equal((html.match(/<h1\b/g) || []).length, 1);
        assert.ok(html.includes('rel="canonical" href="' + origin + route + '"'));
        assert.ok(html.includes("<title>" + page.name.replaceAll("&", "&amp;") + " | Ignotec</title>"));
        assert.ok(html.includes('src="' + page.introImage + '"'));
        assert.ok(html.includes('src="' + page.storyImage + '"'));
        assert.ok(!/<img[^>]+src="https?:/.test(html));
        const schema = JSON.parse(html.match(/<script data-startup-prerender type="application\/ld\+json">(.*?)<\/script>/s)[1]);
        assert.deepEqual(schema, startupSchema(page, origin));
        assert.ok(schema["@graph"].some((entity) => entity["@type"] === (page.isOverview ? "CollectionPage" : "Service")));
        assert.ok(!schema["@graph"].some((entity) => entity.aggregateRating || entity.offers));
        const styles = [...html.matchAll(/<link data-service-style rel="stylesheet" href="([^"]+)"/g)].map((match) => match[1]);
        const css = (await Promise.all(styles.map((file) => readFile("dist" + file, "utf8")))).join("");
        assert.ok(css.includes("service-hero-band"));
        assert.ok(css.includes("startup-page"));
        for (const faq of page.faqs) assert.ok(html.includes(faq.answer.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")));
        for (const insight of getStartupInsights(page)) { assert.ok(html.includes('href="' + insight.path + '"')); files.add(insight.image); }
        for (const file of [page.heroImage, page.introImage, page.storyImage]) files.add(file);
        if (!page.isOverview) {
            const related = startupPages.filter((entry) => entry.category === page.category && entry.slug !== page.slug);
            assert.equal(related.length, 4);
            for (const entry of related) assert.ok(html.includes('href="' + startupPath(entry) + '"'));
        }
    }
    for (const file of files) {
        assert.match(file, /^\/images\/.+\.webp$/);
        const bytes = await readFile("public" + file);
        assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
        assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
        assert.ok((await readFile("dist" + file)).equals(bytes));
    }
});

test("Startup overview, routes and sitemaps expose all ten canonical capabilities", async () => {
    const overview = await readFile("dist/startup-enablement.html", "utf8");
    const sitemap = await readFile("dist/startup-sitemap.xml", "utf8");
    assert.equal((sitemap.match(/<loc>/g) || []).length, 11);
    const main = await readFile("dist/sitemap.xml", "utf8");
    for (const page of startupPages) {
        assert.ok(overview.includes('href="' + startupPath(page) + '"'));
        assert.ok(sitemap.includes(origin + startupPath(page)));
        assert.ok(main.includes(origin + startupPath(page)));
    }
    const router = await readFile("src/router/index.jsx", "utf8");
    assert.ok(router.includes('path: "/startup-enablement/:startupSlug"'));
    const menu = await readFile("src/config/navigationMenus.js", "utf8");
    assert.ok(menu.includes('import { startupMenuGroups } from "./startupMenu"'));
    assert.ok(menu.includes('"/startup-enablement":'));
});
