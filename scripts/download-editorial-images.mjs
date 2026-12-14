// Manual maintenance utility. Not part of the production build.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
import credits from "../src/config/blogImageCredits.json" with { type: "json" };

await mkdir("public/images/blogs/editorial", { recursive: true });
for (const record of credits) {
    if (!/^\/images\/blogs\/editorial\/article-\d{3}\.webp$/.test(record.path)) throw new Error("Unexpected image destination");
    const response = await fetch(`${record.downloadUrl}?w=1600&h=1000&fit=crop&crop=entropy&q=92`);
    if (!response.ok) throw new Error(`Image download failed: ${record.id} (${response.status})`);
    const bytes = await sharp(Buffer.from(await response.arrayBuffer())).resize(1600, 1000, { fit: "cover" }).webp({ quality: 88, effort: 5 }).toBuffer();
    await writeFile("public" + record.path, bytes);
    record.bytes = bytes.length;
    record.sha256 = createHash("sha256").update(bytes).digest("hex");
}
await writeFile("src/config/blogImageCredits.json", JSON.stringify(credits, null, 2) + "\n");
// Keep runtime image metadata separate from download provenance.
const mapping = JSON.parse(await readFile("src/config/blogEditorialImages.json", "utf8"));
for (const record of credits) mapping[record.id] = { path: record.path, alt: record.alt };
await writeFile("src/config/blogEditorialImages.json", JSON.stringify(mapping, null, 2) + "\n");
console.log(`Downloaded ${credits.length} editorial images. Run scripts/audit-blog-images.mjs and review the photographs before publishing.`);
