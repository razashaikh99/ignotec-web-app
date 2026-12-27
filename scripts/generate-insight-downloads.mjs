import { mkdir, writeFile } from "node:fs/promises";
import { blogGuides } from "../src/config/blogGuides.js";
import { insightDownloads } from "../src/config/insightPages.js";

// Small, dependency-free text PDFs built from the same original content as the website.
const ascii = (text) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/[^\x20-\x7e]/g, " ");
const literal = (text) => ascii(text).replace(/[\\()]/g, "\\$&");
function createPdf(guide) {
    const pages = [];
    let commands, y;
    const newPage = () => {
        if (commands) pages.push(commands.join("\n"));
        commands = ["0.16 0.16 0.24 rg", "BT /F2 14 Tf 50 795 Td (IGNOTEC / PRACTICAL GUIDES) Tj ET", "0.48 0.25 0.7 RG 50 780 m 545 780 l S"];
        y = 750;
    };
    const line = (text, bold = false, size = 11) => {
        if (y < 70) newPage();
        commands.push(`BT /${bold ? "F2" : "F1"} ${size} Tf 50 ${y} Td (${literal(text)}) Tj ET`);
        y -= size * 1.65;
    };
    const paragraph = (text, bold = false, size = 11) => {
        let current = "";
        const limit = size >= 18 ? 46 : 87;
        for (const word of ascii(text).split(/\s+/)) {
            if (current && `${current} ${word}`.length > limit) { line(current, bold, size); current = word; }
            else current += (current ? " " : "") + word;
        }
        if (current) line(current, bold, size);
        y -= 10;
    };
    newPage();
    paragraph(guide.title, true, 20);
    paragraph(guide.intro);
    for (const section of guide.sections) {
        if (y < 145) newPage();
        paragraph(section.heading, true, 14);
        section.paragraphs.forEach((text) => paragraph(text));
    }
    paragraph("Planning checklist", true, 14);
    guide.checklist.forEach((text, index) => paragraph(`${index + 1}. ${text}`));
    for (const faq of guide.faqs) { paragraph(faq.question, true); paragraph(faq.answer); }
    paragraph("Discuss your next step with Ignotec: info@ignotec.com");
    pages.push(commands.join("\n"));
    const objects = ["<< /Type /Catalog /Pages 2 0 R >>", "", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"];
    const ids = [];
    pages.forEach((content, index) => {
        const id = objects.length + 1;
        ids.push(id);
        const stream = content + `\nBT /F1 9 Tf 50 35 Td (Ignotec | ${index + 1} / ${pages.length} | ignotec.com) Tj ET`;
        objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${id + 1} 0 R >>`);
        objects.push(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
    });
    objects[1] = `<< /Type /Pages /Count ${ids.length} /Kids [${ids.map((id) => `${id} 0 R`).join(" ")}] >>`;
    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((object, index) => { offsets.push(Buffer.byteLength(pdf)); pdf += `${index + 1} 0 obj\n${object}\nendobj\n`; });
    const xref = Buffer.byteLength(pdf);
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    return pdf;
}
await mkdir("public/downloads", { recursive: true });
for (const download of insightDownloads) {
    const guide = blogGuides.find((item) => item.slug === download.slug);
    if (!guide) throw new Error(`Missing PDF source: ${download.slug}`);
    await writeFile(`public/downloads/${download.file}`, createPdf(guide));
}
console.log(`Generated ${insightDownloads.length} original Ignotec PDF guides`);
