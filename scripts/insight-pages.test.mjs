import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { allInsightPages, insightPages, insightEntries, insightMenuGroups, getInsightPage, insightDownloads } from "../src/config/insightPages.js";
import { insightSchema } from "../src/utils/insightSeo.js";
import { servicePages } from "../src/config/servicePages.js";
import { blogArticles, blogPath } from "../src/config/blogArticles.js";
import { blogGuides } from "../src/config/blogGuides.js";

test("Insights covers every remaining navigation destination and preserves the blog library", () => {
    assert.equal(insightPages.length, 7);
    assert.equal(insightEntries.length, 15);
    assert.equal(allInsightPages.length, 23);
    for (const [, path] of insightMenuGroups.flatMap((group) => group.items)) {
        assert.ok(path === "/insights/blogs" || getInsightPage(path), path);
    }
    assert.equal(new Set(allInsightPages.map((page) => page.path)).size, 23);
    assert.equal(new Set(allInsightPages.map((page) => page.metaDescription)).size, 23);
    assert.equal(getInsightPage("/insights/not-a-category"), undefined);
    assert.equal(getInsightPage("/insights/technology/").name, "Technology Insights");
});
test("all resource and service links resolve to configured internal destinations", async () => {
    const routes = new Set(["/", "/contact", "/digital-assets", "/startup-enablement", "/insights/blogs", ...allInsightPages.map((page) => page.path), ...servicePages.map((page) => `/services/${page.slug}`), ...blogArticles.map(blogPath)]);
    for (const page of allInsightPages) {
        if (page.isEntry) {
            assert.ok(routes.has(page.relatedService), page.relatedService);
            assert.ok(page.sections.length >= 3);
            assert.ok(page.takeaways.length >= 3);
            if (["cases", "success", "events"].includes(page.category)) assert.ok(page.notice);
        } else {
            assert.ok(page.cards.length >= 3);
            assert.equal(new Set(page.cards.map((card) => card.image)).size, page.cards.length);
            for (const card of page.cards) {
                assert.ok(routes.has(card.path), card.path);
                assert.match(card.image, /^\/images\/.+\.webp$/);
                await access("public" + card.image);
            }
        }
    }
});
test("all 23 pages have readable initial HTML, unique metadata and valid matching schema", async () => {
    const sitemap = await readFile("dist/insight-sitemap.xml", "utf8");
    for (const page of allInsightPages) {
        const html = await readFile(`dist${page.path}.html`, "utf8");
        assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, page.path);
        assert.ok(!html.includes("couldn't find that resource"));
        assert.ok(html.includes(`href="https://ignotec.com${page.path}"`));
        assert.ok(html.includes('name="description"'));
        assert.ok(html.includes("data-insight-prerender"));
        assert.ok(html.includes("data-service-style"));
        assert.ok(sitemap.includes(`https://ignotec.com${page.path}</loc>`));
        const schema = insightSchema(page, "https://ignotec.com");
        const parsed = JSON.parse(html.match(/<script data-insight-prerender type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
        assert.deepEqual(parsed, schema);
        const entity = schema["@graph"][1];
        assert.equal(entity["@type"], page.isEntry ? "Article" : "CollectionPage");
        assert.equal(entity.url, "https://ignotec.com" + page.path);
        assert.ok(!html.includes('src="https://'));
    }
    const blog = await readFile("dist/insights/blogs.html", "utf8");
    assert.ok(blog.includes("<h1"));
});
test("three downloadable guides are complete PDF files copied into the production build", async () => {
    for (const download of insightDownloads) {
        const pdf = await readFile(`public/downloads/${download.file}`, "utf8");
        assert.ok(pdf.startsWith("%PDF-1.4"));
        assert.ok(pdf.endsWith("%%EOF\n"));
        assert.ok(pdf.includes("Planning checklist"));
        assert.ok(pdf.includes("info@ignotec.com"));
        const guide = blogGuides.find((item) => item.slug === download.slug);
        assert.ok((pdf.match(/ Tj ET/g) || []).length >= guide.sections.length + guide.checklist.length + 10);
        const offset = Number(pdf.match(/startxref\n(\d+)/)[1]);
        assert.equal(pdf.slice(offset, offset + 4), "xref");
        assert.equal(await readFile(`dist/downloads/${download.file}`, "utf8"), pdf);
    }
});
