import { readFile, writeFile, mkdir } from "node:fs/promises";
import { blogGuides } from "../src/config/blogGuides.js";
const resources = JSON.parse((await readFile(new URL("../src/config/blogResources.json", import.meta.url), "utf8")).replace(/^\uFEFF/, ""));
const origin = new URL(process.env.VITE_SITE_URL || "https://ignotec.com").origin;
const template = await readFile("dist/index.html", "utf8");
const escape = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const base = "/insights/blogs";
async function page(path, title, description, body, schema) {
 const canonical = origin + path;
 const metadata = '<meta data-blog-prerender name="description" content="'+escape(description)+'"><link data-blog-prerender rel="canonical" href="'+escape(canonical)+'"><meta data-blog-prerender property="og:title" content="'+escape(title)+'"><meta data-blog-prerender property="og:description" content="'+escape(description)+'"><meta data-blog-prerender property="og:url" content="'+escape(canonical)+'"><script data-blog-prerender type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+'</script>';
 const html = template.replace(/<title>.*?<\/title>/s, '<title>'+escape(title)+'</title>').replace('</head>',metadata+'</head>').replace('<div id="root"></div>', '<div id="root"><main style="max-width:900px;margin:5rem auto;padding:2rem;font-family:Arial,sans-serif;line-height:1.8">'+body+'</main></div>');
 await mkdir('dist'+path,{recursive:true});
 await writeFile('dist'+path+'/index.html',html);
}
for(const article of blogGuides) {
 const path = base+'/'+article.slug;
 const body = '<a href="'+base+'">All articles</a><p>'+escape(article.topic)+' | Ignotec guide</p><h1>'+escape(article.title)+'</h1><p>'+escape(article.excerpt)+'</p><p>'+escape(article.intro)+'</p>'+article.sections.map(section => '<section><h2>'+escape(section.heading)+'</h2>'+section.paragraphs.map(p => '<p>'+escape(p)+'</p>').join('')+'</section>').join('')+'<h2>Practical next steps</h2><ul>'+article.checklist.map(item => '<li>'+escape(item)+'</li>').join('')+'</ul><h2>Frequently asked questions</h2>'+article.faqs.map(faq => '<h3>'+escape(faq.question)+'</h3><p>'+escape(faq.answer)+'</p>').join('')+(article.sources.length ? '<h2>Further reading</h2>'+article.sources.map(url => '<p><a href="'+escape(url)+'">Google Search documentation</a></p>').join('') : '')+'<p><a href="/contact">Contact Ignotec</a></p>';
 await page(path,article.title+' | Ignotec',article.excerpt,body,{ '@context':'https://schema.org','@type':'BlogPosting',headline:article.title,description:article.excerpt,mainEntityOfPage:origin+path,author:{'@type':'Organization',name:'Ignotec',url:origin},publisher:{'@type':'Organization',name:'Ignotec'},keywords:article.keywords.join(', ') });
}
const title = 'Technology, SEO, AEO & GEO Insights | Ignotec';
const description = 'Explore Ignotec guides on software engineering, SEO, AEO, GEO, AI automation, digital commerce and managed IT, alongside attributed industry reading.';
await page(base,title,description,'<h1>Ignotec guides & industry reading</h1><p>'+description+'</p><h2>Original Ignotec guides</h2>'+blogGuides.map(article => '<article><h3><a href="'+base+'/'+article.slug+'">'+escape(article.title)+'</a></h3><p>'+escape(article.excerpt)+'</p></article>').join('')+'<h2>External reading</h2><p>Articles below belong to their original publishers and open on their websites.</p>'+resources.map(post => '<article><h3><a href="'+escape(post.sourceUrl)+'" rel="noopener noreferrer" target="_blank">'+escape(post.title)+'</a></h3><p>'+escape(post.sourceName)+' | '+escape(post.sourcePublishedAt)+'</p></article>').join(''),{'@context':'https://schema.org','@type':'Blog',name:title,description,url:origin+base});
const paths = [base,...blogGuides.map(article => base+'/'+article.slug)];
await writeFile('dist/blog-sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path => '<url><loc>'+escape(origin+path)+'</loc></url>').join('')+'</urlset>');
console.log('Generated '+paths.length+' crawlable blog pages and blog-sitemap.xml');
