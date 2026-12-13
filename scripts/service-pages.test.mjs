import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { serviceMenuGroups } from "../src/config/serviceMenu.js";
import { servicePages, servicesOverview, serviceAliases, getServicePage } from "../src/config/servicePages.js";
import { serviceTechnologies } from "../src/config/servicePageShared.js";
import { getServiceInsights } from "../src/config/serviceInsights.js";
import { servicePath, serviceSchema } from "../src/utils/serviceSeo.js";

const origin = "https://ignotec.com";
test("every navigation service resolves to its own complete configuration", () => {
    const menu = serviceMenuGroups.flatMap((group) => group.items);
    assert.equal(servicePages.length, 20);
    assert.deepEqual(new Set(menu.map(([, slug]) => slug)), new Set(servicePages.map((page) => page.slug)));
    assert.equal(new Set(servicePages.map((page) => page.metaDescription)).size, 20);
    assert.equal(new Set(servicePages.map((page) => page.heroLines.join(" "))).size, 20);
    assert.equal(new Set(servicePages.map((page) => `${page.introImage}|${page.storyImage}`)).size, 20);
    for (const [name, slug] of menu) {
        const page = getServicePage(slug);
        assert.equal(page.name, name);
        assert.equal(page.offerings.length, 5);
        assert.equal(page.faqs.length, 3);
        assert.ok(page.summary.length > 160);
        assert.ok(page.metaDescription.length <= 170);
        assert.ok(page.technologies.every((key) => serviceTechnologies[key]));
        assert.equal(getServiceInsights(page).length, 3);
    }
    for (const destination of Object.values(serviceAliases)) assert.ok(getServicePage(destination));
    assert.equal(getServicePage("not-a-service"), undefined);
});

test("service and insight imagery is genuinely local WebP", async () => {
    const files = new Set();
    for (const page of [servicesOverview, ...servicePages]) {
        for (const image of [page.heroImage, page.introImage, page.storyImage, ...getServiceInsights(page).map((insight) => insight.image)]) {
            assert.match(image, /^\/images\/.+\.webp$/);
            files.add(image);
        }
    }
    for (const file of files) {
        const bytes = await readFile("public" + file);
        assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
        assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
        assert.ok((await stat("dist" + file)).size > 0);
    }
});

test("the shared React page generates all 21 crawlable service pages", async () => {
    for (const page of [servicesOverview, ...servicePages]) {
        const html = await readFile("dist" + servicePath(page) + "/index.html", "utf8");
        assert.equal(await readFile("dist" + servicePath(page) + ".html", "utf8"), html);
        assert.equal((html.match(/<h1\b/g) || []).length, 1);
        assert.ok(html.includes('rel="canonical" href="' + origin + servicePath(page) + '"'));
        assert.ok(html.includes('src="' + page.introImage + '"'));
        assert.ok(html.includes('src="' + page.storyImage + '"'));
        const stylesheet = html.match(/<link data-service-style rel="stylesheet" href="([^"]+)"/);
        assert.ok(stylesheet, "Pre-rendered pages must load their layout styles before JavaScript");
        assert.ok((await stat("dist" + stylesheet[1])).size > 0);
        assert.ok(!/<img[^>]+src="https?:/.test(html));
        const schema = JSON.parse(html.match(/<script data-service-prerender type="application\/ld\+json">(.*?)<\/script>/s)[1]);
        assert.deepEqual(schema, serviceSchema(page, origin));
        const faq = schema['@graph'].find((item) => item['@type'] === "FAQPage");
        assert.equal(faq.mainEntity.length, page.faqs.length);
        for (const answer of faq.mainEntity) assert.ok(html.includes(answer.acceptedAnswer.text.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")));
        for (const insight of getServiceInsights(page)) assert.ok(html.includes('href="' + insight.path + '"'));
    }
    const sitemap = await readFile("dist/service-sitemap.xml", "utf8");
    assert.equal((sitemap.match(/<loc>/g) || []).length, 21);
    const mainSitemap = await readFile("dist/sitemap.xml", "utf8");
    for (const page of servicePages) assert.ok(mainSitemap.includes(origin + servicePath(page)));
    assert.ok((await readFile("dist/robots.txt", "utf8")).includes(origin + "/sitemap.xml"));
});
