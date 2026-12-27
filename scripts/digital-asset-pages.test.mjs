import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { digitalAssetsMenuGroups } from "../src/config/digitalAssetsMenu.js";
import { digitalAssetPages, digitalAssetsOverview, getDigitalAssetPage, getDigitalAssetInsights } from "../src/config/digitalAssetPages.js";
import { serviceTechnologies } from "../src/config/servicePageShared.js";
import { digitalAssetPath, digitalAssetSchema } from "../src/utils/digitalAssetSeo.js";

const origin = "https://ignotec.com";
test("Digital Assets covers both five-item menus with distinct complete configurations", () => {
    assert.equal(digitalAssetsMenuGroups.length, 2);
    assert.ok(digitalAssetsMenuGroups.every((group) => group.items.length === 5));
    assert.equal(digitalAssetPages.length, 10);
    assert.deepEqual(new Set(digitalAssetsMenuGroups.flatMap((group) => group.items.map(([, slug]) => slug))), new Set(digitalAssetPages.map((page) => page.slug)));
    assert.equal(new Set(digitalAssetPages.map((page) => page.metaDescription)).size, 10);
    assert.equal(new Set(digitalAssetPages.map((page) => page.heroLines.join(" "))).size, 10);
    assert.equal(new Set(digitalAssetPages.map((page) => page.introImage + page.storyImage)).size, 10);
    for (const [name, slug] of digitalAssetsMenuGroups.flatMap((group) => group.items)) {
        const page = getDigitalAssetPage(slug);
        assert.equal(page.name, name);
        assert.ok(page.metaDescription.length <= 170);
        assert.ok(page.summary.length > 180);
        assert.equal(page.offerings.length, 5);
        assert.equal(page.faqs.length, 3);
        assert.ok(page.technologies.every((key) => serviceTechnologies[key]));
        const insights = getDigitalAssetInsights(page);
        assert.equal(insights.length, 3);
        assert.equal(new Set(insights.map((insight) => insight.image)).size, 3);
    }
    assert.equal(getDigitalAssetPage("missing-asset"), undefined);
});

test("all eleven Digital Assets pages render readable HTML, local images and matching metadata", async () => {
    const files = new Set();
    for (const page of [digitalAssetsOverview, ...digitalAssetPages]) {
        const route = digitalAssetPath(page);
        const html = await readFile("dist" + route + ".html", "utf8");
        assert.equal(await readFile("dist" + route + "/index.html", "utf8"), html);
        assert.equal((html.match(/<h1\b/g) || []).length, 1);
        assert.ok(html.includes('rel="canonical" href="' + origin + route + '"'));
        assert.ok(html.includes("<title>" + page.name.replaceAll("&", "&amp;") + " | Ignotec</title>"));
        assert.ok(html.includes('src="' + page.introImage + '"'));
        assert.ok(html.includes('src="' + page.storyImage + '"'));
        assert.ok(!/<img[^>]+src="https?:/.test(html));
        const schema = JSON.parse(html.match(/<script data-digital-asset-prerender type="application\/ld\+json">(.*?)<\/script>/s)[1]);
        assert.deepEqual(schema, digitalAssetSchema(page, origin));
        assert.ok(schema["@graph"].some((entity) => entity["@type"] === "CollectionPage"));
        assert.ok(!schema["@graph"].some((entity) => ["Product", "Offer", "SoftwareApplication"].includes(entity["@type"])));
        const list = schema["@graph"].find((entity) => entity["@type"] === "ItemList");
        assert.equal(list.itemListElement.length, page.isOverview ? 10 : 5);
        const styles = [...html.matchAll(/<link data-service-style rel="stylesheet" href="([^"]+)"/g)].map((match) => match[1]);
        const css = (await Promise.all(styles.map((file) => readFile("dist" + file, "utf8")))).join("");
        assert.ok(css.includes("service-hero-band"));
        assert.ok(css.includes("digital-assets-page"));
        for (const faq of page.faqs) assert.ok(html.includes(faq.answer.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")));
        for (const insight of getDigitalAssetInsights(page)) { assert.ok(html.includes('href="' + insight.path + '"')); files.add(insight.image); }
        for (const file of [page.heroImage, page.introImage, page.storyImage]) files.add(file);
    }
    for (const file of files) {
        assert.match(file, /^\/images\/.+\.webp$/);
        const bytes = await readFile("public" + file);
        assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
        assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
        assert.ok((await readFile("dist" + file)).equals(bytes));
    }
});

test("overview links, application routes and sitemaps expose all Digital Assets pages", async () => {
    const overview = await readFile("dist/digital-assets.html", "utf8");
    const sitemap = await readFile("dist/digital-asset-sitemap.xml", "utf8");
    assert.equal((sitemap.match(/<loc>/g) || []).length, 11);
    const main = await readFile("dist/sitemap.xml", "utf8");
    for (const page of digitalAssetPages) {
        assert.ok(overview.includes('href="' + digitalAssetPath(page) + '"'));
        assert.ok(sitemap.includes(origin + digitalAssetPath(page)));
        assert.ok(main.includes(origin + digitalAssetPath(page)));
    }
    const router = await readFile("src/router/index.jsx", "utf8");
    assert.ok(router.includes('path: "/digital-assets/:assetSlug"'));
    const menu = await readFile("src/config/navigationMenus.js", "utf8");
    assert.ok(menu.includes('import { digitalAssetsMenuGroups } from "./digitalAssetsMenu"'));
    assert.ok(menu.includes('"/digital-assets":'));
});
