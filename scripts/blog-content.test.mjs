import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { blogGuides } from "../src/config/blogGuides.js";
const resources = JSON.parse((await readFile(new URL("../src/config/blogResources.json", import.meta.url),"utf8")).replace(/^\uFEFF/,""));
test("source catalogue retains all 152 distinct original URLs", () => {
 assert.equal(resources.length,152);
 assert.equal(new Set(resources.map(post => post.id)).size,152);
 assert.equal(new Set(resources.map(post => post.sourceUrl)).size,152);
 const counts = {};
 for(const post of resources) {
  counts[post.sourceName] = (counts[post.sourceName] || 0)+1;
  assert.ok(post.title.trim());
  assert.match(post.sourcePublishedAt,/^\d{4}-\d{2}-\d{2}$/);
  const url = new URL(post.sourceUrl);
  assert.ok(['http:','https:'].includes(url.protocol));
  assert.ok(['expando.com.pk','digitalminds.pk','digitalmarketingagency.com.pk'].includes(url.hostname.replace(/^www\./,'')));
 }
 assert.deepEqual(counts, { Expando:103, 'Digital Minds':43, 'Digital Marketing Agency':6 });
});
test("all original guides have unique slugs, useful content and generated SEO pages", async () => {
 assert.equal(blogGuides.length,12);
 assert.equal(new Set(blogGuides.map(guide => guide.slug)).size,12);
 for(const guide of blogGuides) {
  assert.ok(guide.sections.length >= 3);
  assert.ok(guide.faqs.length && guide.checklist.length);
  const html = await readFile('dist/insights/blogs/'+guide.slug+'/index.html','utf8');
  assert.ok(html.includes(guide.slug));
  assert.ok(html.includes('Frequently asked questions'));
  assert.ok(html.includes('name="description"'));
  assert.ok(html.includes('rel="canonical"'));
  const schema = JSON.parse(html.match(/<script data-blog-prerender type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(schema.headline,guide.title);
  assert.equal(schema['@type'],'BlogPosting');
  assert.equal(schema.author.name,'Ignotec');
  assert.equal(schema.datePublished,undefined);
 }
 const sitemap = await readFile('dist/blog-sitemap.xml','utf8');
 assert.equal((sitemap.match(/<loc>/g)||[]).length,13);
 assert.ok(!sitemap.includes('expando.com.pk'));
 const listing = await readFile('dist/insights/blogs/index.html','utf8');
 for(const post of resources) assert.ok(listing.includes(post.sourceUrl.replaceAll('&','&amp;')));
});
