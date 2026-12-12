import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { blogArticles, blogPath, getBlogArticle } from "../src/config/blogArticles.js";
import { blogDescription, blogSchema } from "../src/utils/blogSeo.js";
import imageCredits from "../src/config/blogImageCredits.json" with { type: "json" };
const origin = "https://ignotec.com";
const sourceHosts = ["expando.com.pk", "digitalminds.pk", "digitalmarketingagency.com.pk"];
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

test("all 164 cards have distinct local detail routes and complete content", () => {
    assert.equal(blogArticles.length, 164);
    assert.equal(blogArticles.filter(article => article.kind === "guide").length, 12);
    assert.equal(new Set(blogArticles.map(article => article.slug)).size, 164);
    assert.equal(new Set(blogArticles.map(article => article.id)).size, 164);
    const sourceCounts = {};
    const summaries = new Set();
    for (const article of blogArticles) {
        assert.match(article.slug, /^[a-z0-9-]+$/);
        assert.equal(getBlogArticle(article.slug), article);
        assert.match(blogPath(article), /^\/insights\/blogs\/[a-z0-9-]+$/);
        assert.ok(article.intro.length > 100);
        assert.ok(article.sections.length > 0);
        assert.ok(article.sections.every(section => section.paragraphs.every(paragraph => paragraph.length > 80)));
        assert.ok(blogDescription(article).length <= 160);
        if (article.kind === "brief") {
            sourceCounts[article.sourceName] = (sourceCounts[article.sourceName] || 0) + 1;
            assert.ok(sourceHosts.includes(new URL(article.sourceUrl).hostname.replace(/^www\./, "")));
            assert.ok(getBlogArticle(article.relatedGuideSlug));
            assert.ok(!summaries.has(article.intro), "Every imported article needs its own overview");
            summaries.add(article.intro);
            const schema = blogSchema(article, origin);
            assert.equal(schema.genre, "Editorial summary");
            assert.equal(schema.isBasedOn.url, article.sourceUrl);
            assert.equal(schema.isBasedOn.datePublished, article.sourcePublishedAt);
            assert.equal(schema.datePublished, undefined, "Source date must not become Ignotec's publication date");
        }
    }
    assert.deepEqual(sourceCounts, { Expando: 103, "Digital Minds": 43, "Digital Marketing Agency": 6 });
    assert.equal(getBlogArticle("unknown-article"), undefined);
});

test("every article image exists locally and matches the downloaded file integrity", async () => {
    const available = new Set(imageCredits.map(image => image.path));
    for (const article of blogArticles) {
        assert.match(article.image, /^\/images\/blogs\/[a-z0-9-]+\.webp$/);
        assert.ok(available.has(article.image));
        assert.ok(article.imageAlt.trim());
    }
    for (const image of imageCredits) {
        const bytes = await readFile("public" + image.path);
        assert.equal(bytes.length, image.bytes);
        assert.equal(createHash("sha256").update(bytes).digest("hex"), image.sha256);
        assert.ok(bytes.length > 1000, "An image must not be an HTML error response");
        assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
        assert.equal(bytes.subarray(8, 12).toString(), "WEBP", "The content must be genuine WebP, not a renamed PNG/JPG");
        assert.ok((await readFile("dist" + image.path)).equals(bytes));
    }
    assert.ok((await readdir("public/images/blogs")).every(filename => filename.endsWith(".webp")));
});

test("all detail pages and the listing are crawlable without outgoing source links", async () => {
    for (const article of blogArticles) {
        const html = await readFile("dist" + blogPath(article) + "/index.html", "utf8");
        assert.ok(html.includes('src="' + article.image + '"'));
        assert.ok(html.includes('rel="canonical" href="' + origin + blogPath(article) + '"'));
        assert.ok(html.includes('name="description"'));
        const schema = JSON.parse(html.match(/<script data-blog-prerender type="application\/ld\+json">(.*?)<\/script>/s)[1]);
        assert.equal(schema.headline, article.title);
        assert.equal(schema.mainEntityOfPage, origin + blogPath(article));
        assert.deepEqual(schema.image, [origin + article.image]);
        if (article.kind === "brief") {
            assert.ok(html.includes("Ignotec editorial summary"));
            assert.ok(!html.includes('href="' + escape(article.sourceUrl) + '"'));
        }
    }
    const sitemap = await readFile("dist/blog-sitemap.xml", "utf8");
    assert.equal((sitemap.match(/<loc>/g) || []).length, 165);
    const listing = await readFile("dist/insights/blogs/index.html", "utf8");
    for (const article of blogArticles) assert.ok(listing.includes('href="' + blogPath(article) + '"'));
    for (const host of sourceHosts) {
        assert.ok(!sitemap.includes(host));
        assert.ok(!new RegExp('href="https?://(?:www\\.)?' + host.replaceAll('.', '\\.') + '/').test(listing));
    }
});
