import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { createHash } from "node:crypto";
import { blogArticles } from "../src/config/blogArticles.js";

const paths = new Set();
const checksums = new Set();
const fingerprints = [];
for (const article of blogArticles) {
    if (paths.has(article.image)) throw new Error(`Reused image path: ${article.image}`);
    paths.add(article.image);
    const bytes = await readFile("public" + article.image);
    const hash = createHash("sha256").update(bytes).digest("hex");
    if (checksums.has(hash)) throw new Error(`Duplicate image bytes: ${article.image}`);
    checksums.add(hash);
    const metadata = await sharp(bytes).metadata();
    if (metadata.format !== "webp" || metadata.width !== 1600 || metadata.height !== 1000) throw new Error(`Unexpected image format or dimensions: ${article.image}`);
    const data = await sharp(bytes).resize(9, 8, { fit: "fill" }).greyscale().raw().toBuffer();
    let fingerprint = 0n;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) fingerprint = (fingerprint << 1n) | BigInt(data[y * 9 + x] > data[y * 9 + x + 1]);
    fingerprints.push({ path: article.image, fingerprint });
}
const similar = [];
for (let a = 0; a < fingerprints.length; a++) for (let b = a + 1; b < fingerprints.length; b++) {
    let bits = fingerprints[a].fingerprint ^ fingerprints[b].fingerprint;
    let distance = 0;
    while (bits) { distance++; bits &= bits - 1n; }
    if (distance <= 5) similar.push({ first: fingerprints[a].path, second: fingerprints[b].path, distance });
}
if (similar.length) throw new Error(`Visually similar images need review: ${JSON.stringify(similar)}`);
console.log(`Verified ${paths.size} unique 1600x1000 WebP blog images; no duplicate hashes or near-identical perceptual fingerprints.`);
