import { readFile, writeFile, unlink, realpath } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const root = await realpath("public/images/blogs");
const credits = JSON.parse(await readFile("src/config/blogImageCredits.json", "utf8"));
const obsolete = [];
let before = 0;
let after = 0;

for (const image of credits) {
    if (!/^\/images\/blogs\/[a-z0-9-]+\.(webp|png|jpe?g)$/.test(image.path)) throw new Error(`Unexpected asset path: ${image.path}`);
    const originalPath = await realpath(`public${image.path}`);
    if (!originalPath.startsWith(root + path.sep)) throw new Error("Asset is outside the blog directory");
    let bytes = await readFile(originalPath);
    before += bytes.length;
    const original = await sharp(bytes).metadata();
    if (original.format !== "webp") {
        bytes = await sharp(bytes).webp({ quality: 88, effort: 6, smartSubsample: true }).toBuffer();
        const converted = await sharp(bytes).metadata();
        const needsTransparency = original.hasAlpha && (await sharp(originalPath).stats()).channels.at(-1).min < 255;
        if (converted.format !== "webp" || converted.width !== original.width || converted.height !== original.height || (needsTransparency && !converted.hasAlpha)) {
            throw new Error(`Conversion validation failed: ${image.id}`);
        }
        const nextPath = image.path.replace(/\.(png|jpe?g)$/, ".webp");
        await writeFile(`public${nextPath}`, bytes);
        obsolete.push(originalPath);
        image.path = nextPath;
    }
    image.bytes = bytes.length;
    image.sha256 = createHash("sha256").update(bytes).digest("hex");
    after += bytes.length;
}

// Publish the references only after all conversions have been validated.
await writeFile("src/config/blogImageCredits.json", JSON.stringify(credits, null, 2) + "\n");
await writeFile("src/config/blogLocalImages.json", JSON.stringify(Object.fromEntries(credits.map(image => [image.id, { path: image.path, credit: image.sourceName }])), null, 2) + "\n");
for (const filename of obsolete) await unlink(filename);
console.log(JSON.stringify({ converted: obsolete.length, assets: credits.length, beforeBytes: before, afterBytes: after }));
