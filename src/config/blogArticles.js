import { blogGuides } from "./blogGuides.js";
import editorial from "./blogEditorial.json" with { type: "json" };
import images from "./blogEditorialImages.json" with { type: "json" };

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

const nextSteps = {
    "Digital Commerce": ["Map one complete order journey, including exceptions and returns.", "Check product, payment and fulfilment ownership with the people involved.", "Review a working example before expanding the scope."],
    "SEO, AEO & GEO": ["Choose a customer question and the page that should answer it.", "Check the page's accessibility, accuracy and next action.", "Record relevant enquiries alongside discovery metrics."],
    "Local SEO": ["Confirm actual service coverage and business contact details.", "Review the journey from local discovery to a useful enquiry.", "Keep account ownership and information updates assigned."],
    "Artificial Intelligence": ["Choose a contained task and approved input information.", "Define human review, exceptions and responsibility for the output.", "Compare the assisted process with an observed starting point."],
    "Software Engineering": ["Describe the first useful user task and its expected result.", "Identify data, access and integration dependencies.", "Test a working version and agree maintenance ownership."],
    "Cloud & IT": ["Map the systems, access and data involved in the workload.", "Agree operational responsibilities and recovery requirements.", "Test the relevant failure and restoration journey."],
    "Business Automation": ["Map the current process and the owner of each record.", "Define review, exception and escalation steps.", "Automate a small handover before extending the workflow."],
    "Digital Marketing": ["Define the audience, offer and useful customer outcome.", "Connect the message, landing experience and response process.", "Review outcome quality together with the full delivery costs."],
};

function withImage(article, key) {
    const image = images[key];
    if (!image) throw new Error(`Missing editorial image: ${key}`);
    return { ...article, image: image.path, imageAlt: image.alt, imageWidth: 1600, imageHeight: 1000 };
}

export const blogArticles = [
    ...blogGuides.map((guide, index) => withImage({ ...guide, id: `ignotec-${guide.slug}`, kind: "guide", sourceName: "Ignotec", sources: [] }, `article-${String(index + 1).padStart(3, "0")}`)),
    ...editorial.map((article) => {
        const guide = blogGuides.find((entry) => entry.topic === article.topic) || blogGuides[11];
        return withImage({
            id: article.id, slug: article.slug, title: article.title, kind: "insight", sourceName: "Ignotec",
            topic: article.topic, industry: "Cross-industry", keywords: [article.topic, ...guide.keywords],
            excerpt: article.intro, intro: article.intro,
            sections: [{ heading: "A practical way forward", paragraphs: [article.practical] }],
            checklist: nextSteps[article.topic] || nextSteps["Digital Marketing"], faqs: [], sources: [], relatedGuideSlug: guide.slug,
        }, article.imageKey);
    }),
];

export const getBlogArticle = (slug) => blogArticles.find((article) => article.slug === slug);
export const blogPath = (article) => `/insights/blogs/${article.slug}`;
