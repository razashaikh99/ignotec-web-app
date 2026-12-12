import { useEffect } from "react";
import { blogDescription, blogSchema } from "../../../utils/blogSeo";
export default function BlogMetadata({ title, description, slug, article }) {
 useEffect(() => {
  document.head.querySelectorAll("[data-blog-prerender]").forEach(element => element.remove());
  const previousTitle = document.title;
  document.title = title;
  const summary = article ? blogDescription(article) : description;
  const url = new URL("/insights/blogs" + (slug ? "/" + slug : ""), import.meta.env.VITE_SITE_URL || "https://ignotec.com").href;
  const cleanups = [];
  function tag(selector, attributes) {
   let element = document.head.querySelector(selector);
   const existed = Boolean(element);
   if (!element) { element = document.createElement(selector.startsWith("link") ? "link" : "meta"); document.head.append(element); }
   const previous = element.outerHTML;
   Object.entries(attributes).forEach(([key,value]) => element.setAttribute(key,value));
   cleanups.push(() => { if (existed) element.outerHTML = previous; else element.remove(); });
  }
  tag('meta[name="description"]', { name: "description", content: summary });
  tag('link[rel="canonical"]', { rel: "canonical", href: url });
  for (const [property,content] of Object.entries({ "og:title": title, "og:description": summary, "og:url": url, "og:type": article ? "article" : "website", ...(article ? { "og:image": new URL(article.image, url).href } : {}) })) tag('meta[property="'+property+'"]',{property,content});
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(article ? blogSchema(article, new URL(url).origin) : { "@context": "https://schema.org", "@type": "Blog", name: title, description: summary, url });
  document.head.append(script);
  return () => { document.title = previousTitle; cleanups.forEach(cleanup => cleanup()); script.remove(); };
 },[title,description,slug,article]);
 return null;
}
