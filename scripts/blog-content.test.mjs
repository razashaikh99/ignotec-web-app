import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { blogArticles, blogPath, getBlogArticle } from "../src/config/blogArticles.js";
import { blogDescription, blogSchema } from "../src/utils/blogSeo.js";
import imageCredits from "../src/config/blogImageCredits.json" with { type: "json" };
import redirects from "../src/config/blogRedirects.json" with { type: "json" };
const origin = "https://ignotec.com";
const publisherBranding = /expando|digital\s*minds|digitalmarketingagency|digitalmarketingagency\.com\.pk|source-attributed|industry brief|Source:/i;

test("all 164 articles have original Ignotec content and clean internal routes", () => {
    assert.equal(blogArticles.length, 164);
    assert.equal(blogArticles.filter(article => article.kind === "guide").length, 12);
    assert.equal(blogArticles.filter(article => article.kind === "insight").length, 152);
    assert.equal(new Set(blogArticles.map(article => article.slug)).size, 164);
    assert.equal(new Set(blogArticles.map(article => article.id)).size, 164);
    assert.equal(new Set(blogArticles.map(article => article.intro)).size, 164);
    for (const article of blogArticles) {
        assert.match(article.slug, /^[a-z0-9-]+$/);
        assert.equal(getBlogArticle(article.slug), article);
        assert.equal(article.sourceName, "Ignotec");
        assert.equal(article.sourceUrl, undefined);
        assert.equal(article.sourcePublishedAt, undefined);
        assert.deepEqual(article.sources, []);
        assert.ok(!publisherBranding.test(JSON.stringify(article)), article.slug);
        assert.ok(article.intro.length > 100);
        assert.ok(article.sections.length > 0);
        assert.ok(article.sections.every(section => section.paragraphs.every(paragraph => paragraph.length > 80)));
        assert.ok(blogDescription(article).length <= 160);
        if (article.relatedGuideSlug) assert.ok(getBlogArticle(article.relatedGuideSlug));
        assert.equal(blogSchema(article, origin).isBasedOn, undefined);
    }
    assert.equal(getBlogArticle("unknown-article"), undefined);
});

test("every blog has a distinct full-size local WebP photograph", async () => {
    assert.equal(imageCredits.length, 164);
    assert.equal(new Set(blogArticles.map(article => article.image)).size, 164);
    assert.equal(new Set(imageCredits.map(image => image.sha256)).size, 164);
    assert.equal(new Set(imageCredits.map(image => image.photoId)).size, 164);
    for (const article of blogArticles) {
        assert.match(article.image, /^\/images\/blogs\/editorial\/article-\d{3}\.webp$/);
        const record = imageCredits.find(image => image.path === article.image);
        assert.ok(record);
        const bytes = await readFile("public" + article.image);
        assert.equal(bytes.length, record.bytes);
        assert.equal(createHash("sha256").update(bytes).digest("hex"), record.sha256);
        const metadata = await sharp(bytes).metadata();
        assert.equal(metadata.format, "webp");
        assert.equal(metadata.width, 1600);
        assert.equal(metadata.height, 1000);
        assert.ok((await readFile("dist" + article.image)).equals(bytes));
        assert.ok(article.imageAlt.trim());
    }
});

test("rendered blog HTML and schema contain no publisher references or outgoing source links", async () => {
    for (const article of blogArticles) {
        const html = await readFile("dist" + blogPath(article) + "/index.html", "utf8");
        assert.ok(html.includes('src="' + article.image + '"'));
        assert.ok(html.includes('rel="canonical" href="' + origin + blogPath(article) + '"'));
        assert.ok(!publisherBranding.test(html), article.slug);
        assert.ok(!/href="https?:/.test(html.replace(/<head>[\s\S]*?<\/head>/, "")));
        assert.ok(html.includes("object-fit:cover"));
        assert.ok(!html.includes("object-fit:contain"));
        const schema = JSON.parse(html.match(/<script data-blog-prerender type="application\/ld\+json">(.*?)<\/script>/s)[1]);
        assert.equal(schema.headline, article.title);
        assert.equal(schema.mainEntityOfPage, origin + blogPath(article));
        assert.deepEqual(schema.image, [origin + article.image]);
        assert.equal(schema.isBasedOn, undefined);
        assert.equal(schema.publisher.name, "Ignotec");
    }
    const sitemap = await readFile("dist/blog-sitemap.xml", "utf8");
    assert.equal((sitemap.match(/<loc>/g) || []).length, 165);
    assert.ok(!publisherBranding.test(sitemap));
    const listing = await readFile("dist/insights/blogs/index.html", "utf8");
    assert.ok(!publisherBranding.test(listing));
    for (const article of blogArticles) assert.ok(listing.includes('href="' + blogPath(article) + '"'));
});

test("old article links redirect to the clean canonical URLs", async () => {
    const deployment = JSON.parse(await readFile("vercel.json", "utf8"));
    assert.equal(Object.keys(redirects).length, 152);
    for (const [oldSlug, slug] of Object.entries(redirects)) {
        assert.ok(getBlogArticle(slug));
        assert.ok(deployment.redirects.some(route => route.source === "/insights/blogs/" + oldSlug && route.destination === "/insights/blogs/" + slug && route.permanent));
    }
});
