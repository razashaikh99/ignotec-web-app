import { blogGuides } from "./blogGuides.js";
import editorialImages from "./blogEditorialImages.json" with { type: "json" };
import { insightEntries, entryCard } from "./insightEntries.js";
import { insightMenuGroups } from "./insightMenu.js";

export const insightDownloads = [
    { slug: "custom-software-saas-development-roadmap", file: "mvp-workflow-planning-guide.pdf", label: "Software & MVP Planning Guide" },
    { slug: "seo-aeo-geo-strategy-pakistan", file: "search-foundations-guide.pdf", label: "SEO, AEO & GEO Foundations" },
    { slug: "managed-it-cloud-cybersecurity-basics", file: "resilient-business-it-guide.pdf", label: "Resilient Business IT Guide" },
];
export const guideCard = (slug, download) => {
    const index = blogGuides.findIndex((guide) => guide.slug === slug);
    if (index < 0) throw new Error(`Missing insight guide: ${slug}`);
    const guide = blogGuides[index];
    const image = editorialImages[`article-${String(index + 1).padStart(3, "0")}`];
    return { id: slug, title: download?.label || guide.title, description: guide.excerpt, path: `/insights/blogs/${slug}`, image: image.path, imageAlt: image.alt, type: download ? "Downloadable guide" : guide.topic, ...(download ? { downloadPath: `/downloads/${download.file}` } : {}) };
};
const definitions = [
    { slug: "technology", name: "Technology Insights", eyebrow: "Ideas into practice", heading: "Make sense of technology. Make better decisions.", summary: "Explore practical perspectives on software engineering, artificial intelligence, cloud infrastructure and connected business systems.", cards: ["ai-agents-workflow-automation", "custom-software-saas-development-roadmap", "managed-it-cloud-cybersecurity-basics", "crm-sales-operations-automation", "technical-seo-react-business-websites", "shopify-woocommerce-custom-commerce"].map((slug) => guideCard(slug)) },
    { slug: "research-reports", category: "research", name: "Research & Reports", eyebrow: "Clarity before investment", heading: "Ask the right questions before your next digital investment.", summary: "Original Ignotec decision briefs help teams review digital readiness, search discoverability and automation opportunities.", notice: "These are practical review frameworks, rather than commissioned surveys or reports containing independently collected market data." },
    { slug: "guides-ebooks", name: "Guides & E-Books", eyebrow: "Tools for your next step", heading: "Useful guidance. Ready to read and put to work.", summary: "Read our original planning guides online or download a PDF to share with your team. Start with software delivery, search foundations or resilient business IT.", cards: insightDownloads.map((download) => guideCard(download.slug, download)) },
    { slug: "case-studies", category: "cases", name: "Case Studies", eyebrow: "From challenge to approach", heading: "Explore how a business challenge can become a focused solution.", summary: "Follow illustrative scenarios that connect a business need with practical technology decisions, delivery controls and evaluation questions.", notice: "These examples are illustrative. They do not represent named client engagements, delivered projects or verified client results.", path: "/case-studies" },
    { slug: "success-stories", category: "success", name: "Success Stories", eyebrow: "Define what progress means", heading: "Look beyond activity. Recognise useful business outcomes.", summary: "Explore outcome frameworks for better customer journeys, clearer handovers and more accountable automation.", notice: "These are illustrative outcome frameworks, not customer testimonials or claims of achieved performance." },
    { slug: "news", category: "news", name: "News & Announcements", eyebrow: "What's new at Ignotec", heading: "Stay connected with the evolving Ignotec website.", summary: "Discover updates to our service information, startup capabilities and original reading library. Explore the resources behind each update." },
    { slug: "events-webinars", category: "events", name: "Events & Webinars", eyebrow: "Learn through conversation", heading: "Bring your questions. Explore a practical workshop topic.", summary: "Review proposed discussion outlines for startup planning, search content and controlled automation, then contact Ignotec to discuss a suitable session.", notice: "These are workshop outlines. No public event date, recording or open registration is currently announced." },
];
export const insightPages = definitions.map((page) => ({
    ...page, path: page.path || `/insights/${page.slug}`, metaDescription: page.summary,
    cards: page.cards || insightEntries.filter((entry) => entry.category === page.category).map(entryCard),
    introImage: "/images/services/hero-ribbons.webp",
}));
export const insightsOverview = {
    slug: "", path: "/insights", name: "Insights", isOverview: true, eyebrow: "The Ignotec knowledge centre",
    heading: "Knowledge that drives innovation.",
    summary: "Explore ideas, practical guides and perspectives across technology, digital growth and business transformation. Find a useful starting point for your next decision.",
    metaDescription: "Explore Ignotec insights, technology guides, decision briefs, illustrative business scenarios, website updates and workshop outlines.",
    introImage: "/images/services/hero-ribbons.webp",
    cards: [guideCard("ai-agents-workflow-automation"), guideCard("seo-aeo-geo-strategy-pakistan"), guideCard("custom-software-saas-development-roadmap")],
};
export const allInsightPages = [insightsOverview, ...insightPages, ...insightEntries];
export const getInsightPage = (path) => allInsightPages.find((page) => page.path === path.replace(/\/$/, ""));
export { insightMenuGroups, insightEntries };
