// Manual asset import; application pages only load the downloaded local files.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
const review = JSON.parse(await readFile(".tmp-blog-sources/review.json", "utf8"));
await mkdir("public/images/blogs", { recursive: true });
let existingCredits = [];
try { existingCredits = JSON.parse(await readFile("src/config/blogImageCredits.json", "utf8")); } catch { /* First import. */ }
const credits = existingCredits.filter((image) => image.id.startsWith("guide-"));
const failed = [];
let cursor = 0;
async function worker() {
    while (cursor < review.length) {
        const post = review[cursor++];
        if (!post.imageUrl) continue;
        try {
            const response = await fetch(post.imageUrl, { signal: AbortSignal.timeout(60000) });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            let bytes = Buffer.from(await response.arrayBuffer());
            const extension = bytes.subarray(0, 4).toString() === "RIFF" && bytes.subarray(8, 12).toString() === "WEBP" ? "webp"
                : bytes[0] === 0xff && bytes[1] === 0xd8 ? "jpg"
                : bytes.subarray(1, 4).toString() === "PNG" ? "png" : null;
            if (!extension || bytes.length > 12 * 1024 * 1024) throw new Error("Unsupported or oversized image");
            if (extension !== "webp") bytes = await sharp(bytes).webp({ quality: 88, effort: 6, smartSubsample: true }).toBuffer();
            const path = `/images/blogs/${post.id}.webp`;
            await writeFile(`public${path}`, bytes);
            credits.push({ id: post.id, path, sourceName: post.sourceName, sourceUrl: post.imageUrl, articleUrl: post.sourceUrl, bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex") });
        } catch (error) {
            failed.push({ id: post.id, error: error.message });
        }
    }
}
await Promise.all(Array.from({ length: 4 }, worker));
credits.sort((a, b) => a.id.localeCompare(b.id));
await writeFile("src/config/blogImageCredits.json", JSON.stringify(credits, null, 2) + "\n");
await writeFile("src/config/blogLocalImages.json", JSON.stringify(Object.fromEntries(credits.map(image => [image.id, { path: image.path, credit: image.sourceName }])), null, 2) + "\n");
console.log(JSON.stringify({ downloaded: credits.length, totalMB: Math.round(credits.reduce((total, item) => total + item.bytes, 0) / 10485.76) / 100, failed }));
if (failed.length) process.exitCode = 1;
