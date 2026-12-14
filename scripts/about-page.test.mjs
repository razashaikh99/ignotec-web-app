import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { aboutPage, aboutSections } from "../src/config/aboutPage.js";
import { aboutSchema } from "../src/utils/aboutSeo.js";
import { servicePages } from "../src/config/servicePages.js";

test("About page renders every configured company section and valid capability links", async () => {
    const html = await readFile("dist/about.html", "utf8");
    assert.equal(await readFile("dist/about/index.html", "utf8"), html);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    for (const section of aboutSections) {
        assert.equal((html.match(new RegExp(`id="${section.id}"`, "g")) || []).length, 1);
        assert.ok(html.includes(`href="/about#${section.id}"`));
    }
    const menu = await readFile("src/config/navigationMenus.js", "utf8");
    for (const section of aboutSections.filter((section) => section.id !== "who-we-are")) assert.ok(menu.includes(`/about#${section.id}`));
    for (const card of [...aboutPage.team.cards, ...aboutPage.portfolio.cards]) assert.ok(servicePages.some((page) => card.path === `/services/${page.slug}`));
    const deployment = JSON.parse(await readFile("vercel.json", "utf8"));
    for (const section of aboutSections) assert.ok(deployment.redirects.some((item) => item.source === `/about/${section.id}` && item.destination === `/about#${section.id}`));
});

test("About SEO and imagery describe Ignotec without invented offices or personnel", async () => {
    const html = await readFile("dist/about.html", "utf8");
    assert.ok(html.includes('rel="canonical" href="https://ignotec.com/about"'));
    assert.ok(html.includes("<title>About Us | Ignotec</title>"));
    const schema = JSON.parse(html.match(/<script data-about-prerender type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.deepEqual(schema, aboutSchema(aboutPage, "https://ignotec.com"));
    const organisation = schema["@graph"].find((item) => item["@type"] === "Organization");
    assert.equal(organisation.email, "info@ignotec.com");
    assert.equal(organisation.address, undefined);
    assert.equal(organisation.employee, undefined);
    const images = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((match) => match[1]);
    assert.ok(images.length >= 12);
    for (const file of new Set(images)) {
        assert.match(file, /^\/images\/.+\.webp$/);
        const bytes = await readFile("public" + file);
        assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
        assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
    }
    const css = (await Promise.all([...html.matchAll(/<link data-service-style rel="stylesheet" href="([^"]+)"/g)].map((match) => readFile("dist" + match[1], "utf8")))).join("");
    assert.ok(css.includes("about-hero-band"));
    assert.ok(css.includes("about-presence-tab"));
    assert.ok((await readFile("dist/sitemap.xml", "utf8")).includes("https://ignotec.com/about"));
});
