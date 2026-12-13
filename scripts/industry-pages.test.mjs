import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { industryMenuGroups } from "../src/config/industryMenu.js";
import { industryPages, industriesOverview, industryAliases, getIndustryPage, getIndustryInsights } from "../src/config/industryPages.js";
import { servicePages } from "../src/config/servicePages.js";
import { serviceTechnologies } from "../src/config/servicePageShared.js";
import { industryPath, industrySchema } from "../src/utils/industrySeo.js";

test("every header and footer industry has complete, distinct page content", () => {
    const menu = industryMenuGroups.flatMap((group) => group.items);
    assert.equal(industryPages.length, 10);
    assert.deepEqual(new Set(menu.map(([, slug]) => slug)), new Set(industryPages.map((page) => page.slug)));
    assert.equal(new Set(industryPages.map((page) => page.metaDescription)).size, 10);
    assert.equal(new Set(industryPages.map((page) => page.heroLines.join(" "))).size, 10);
    assert.equal(new Set(industryPages.map((page) => page.introImage)).size, 10);
    for (const [name, slug] of menu) {
        const page = getIndustryPage(slug);
        assert.equal(page.name, name);
        assert.ok(page.metaDescription.length <= 170);
        assert.ok(page.offerings.length >= 5);
        assert.equal(page.approach.length, 3);
        assert.equal(page.scenarios.length, 2);
        assert.equal(page.faqs.length, 3);
        assert.equal(getIndustryInsights(page).length, 3);
        for (const key of page.technologies) assert.ok(serviceTechnologies[key]);
        for (const item of [...page.offerings.flatMap((offering) => offering.links), ...page.scenarios]) {
            assert.ok(servicePages.some((service) => item.path === `/services/${service.slug}`), item.path);
        }
    }
    for (const slug of Object.values(industryAliases)) assert.ok(getIndustryPage(slug));
    assert.equal(getIndustryPage("unknown-industry"), undefined);
});

test("all industry pages render searchable HTML, matching schema and local WebP assets", async () => {
    const images = new Set();
    for (const page of [industriesOverview, ...industryPages]) {
        const route = industryPath(page);
        const html = await readFile(`dist${route}.html`, "utf8");
        assert.equal(await readFile(`dist${route}/index.html`, "utf8"), html);
        assert.equal((html.match(/<h1\b/g) || []).length, 1);
        assert.ok(html.includes(`rel="canonical" href="https://ignotec.com${route}"`));
        assert.ok(html.includes('data-industry-prerender'));
        assert.ok(!/<img[^>]+src="https?:/.test(html));
        const schema = JSON.parse(html.match(/<script data-industry-prerender type="application\/ld\+json">(.*?)<\/script>/s)[1]);
        assert.deepEqual(schema, industrySchema(page, "https://ignotec.com"));
        for (const faq of page.faqs) assert.ok(html.includes(faq.answer.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")));
        const styles = [...html.matchAll(/<link data-service-style rel="stylesheet" href="([^"]+)"/g)].map((match) => match[1]);
        const css = (await Promise.all(styles.map((file) => readFile("dist" + file, "utf8")))).join("");
        assert.ok(css.includes("service-hero-band"), "Initial HTML must include shared hero styles");
        assert.ok(css.includes("industry-arrow"), "Initial HTML must include industry layout styles");
        for (const insight of getIndustryInsights(page)) assert.ok(html.includes(`href="${insight.path}"`));
        for (const file of [page.heroImage, page.introImage, page.scopeImage, ...page.approach.map((item) => item.image), ...getIndustryInsights(page).map((item) => item.image)]) images.add(file);
    }
    for (const file of images) {
        assert.match(file, /^\/images\/.+\.webp$/);
        const bytes = await readFile("public" + file);
        assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
        assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
        assert.ok((await stat("dist" + file)).size > 0);
    }
    const sitemap = await readFile("dist/industry-sitemap.xml", "utf8");
    assert.equal((sitemap.match(/<loc>/g) || []).length, 11);
    const all = await readFile("dist/sitemap.xml", "utf8");
    for (const page of industryPages) assert.ok(all.includes("https://ignotec.com" + industryPath(page)));
});

test("legacy industry URLs redirect and current navigation uses industry routes", async () => {
    const deployment = JSON.parse(await readFile("vercel.json", "utf8"));
    assert.ok(deployment.cleanUrls);
    assert.ok(deployment.redirects.some((redirect) => redirect.source === "/solutions/:industrySlug" && redirect.destination === "/industries/:industrySlug"));
    const menus = await readFile("src/config/navigationMenus.js", "utf8");
    assert.ok(menus.includes('"/industries":'));
    assert.ok(!menus.includes('"/solutions":'));
    const footer = await readFile("src/components/Footer/index.jsx", "utf8");
    assert.ok(footer.includes("`/industries/${path}`"));
});
