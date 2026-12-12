import { blogGuides } from "./blogGuides.js";
import resources from "./blogResources.json" with { type: "json" };
import summaries from "./blogResourceSummaries.json" with { type: "json" };
import localImages from "./blogLocalImages.json" with { type: "json" };

const images = new Map(Object.entries(localImages));
const guideImageIds = [
    "guide-search", "guide-search", "guide-software", "guide-commerce",
    "guide-analytics", "guide-ai", "guide-software", "guide-analytics",
    "guide-automation", "guide-cloud", "guide-content", "guide-partner",
];

export function classifyBlog(title) {
    if (/local seo|local business|business listing/i.test(title)) return "Local SEO";
    if (/seo|search|aeo|geo\b|hreflang/i.test(title)) return "SEO, AEO & GEO";
    if (/shopify|commerce|woocommerce|store|daraz|payment gateway/i.test(title)) return "Digital Commerce";
    if (/cloud|hosting|security|cyber/i.test(title)) return "Cloud & IT";
    if (/crm|dispatch|automation|workflow/i.test(title)) return "Business Automation";
    if (/artificial|\bai\b|chatgpt/i.test(title)) return "Artificial Intelligence";
    if (/software|development|website|web design|saas|api|wkwebview|app/i.test(title)) return "Software Engineering";
    return "Digital Marketing";
}

function withImage(article, imageId) {
    const image = images.get(imageId);
    if (!image) throw new Error(`Missing local blog image: ${imageId}`);
    return { ...article, image: image.path, imageAlt: article.title, imageCredit: image.credit };
}

export const blogArticles = [
    ...blogGuides.map((guide, index) => withImage({
        ...guide, id: `ignotec-${guide.slug}`, kind: "guide", sourceName: "Ignotec",
    }, guideImageIds[index])),
    ...resources.map((resource) => {
        const summary = summaries[resource.id];
        if (!summary?.[0] || !summary?.[1] || !resource.slug) throw new Error(`Incomplete article: ${resource.id}`);
        const topic = classifyBlog(resource.title);
        const relatedGuide = blogGuides.find((guide) => guide.topic === topic) || blogGuides[11];
        return withImage({
            ...resource,
            kind: "brief",
            topic,
            industry: "Cross-industry",
            keywords: [topic, ...relatedGuide.keywords],
            excerpt: summary[0],
            intro: summary[0],
            sections: [{ heading: "Putting this into practice", paragraphs: [summary[1]] }],
            checklist: [],
            faqs: [],
            sources: [],
            relatedGuideSlug: relatedGuide.slug,
        }, images.has(resource.id) ? resource.id : "guide-commerce");
    }),
];

export const getBlogArticle = (slug) => blogArticles.find((article) => article.slug === slug);
export const blogPath = (article) => `/insights/blogs/${article.slug}`;
