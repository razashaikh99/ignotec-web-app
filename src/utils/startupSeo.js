import { startupPages, startupCategories } from "../config/startupPages.js";

export const startupPath = (page) => page.slug ? `/startup-enablement/${page.slug}` : "/startup-enablement";
export function startupSchema(page, origin) {
    const base = new URL(origin).origin;
    const url = base + startupPath(page);
    const entityId = url + "#capability";
    return { "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": base + "/#organization", name: "Ignotec", url: base, email: "info@ignotec.com" },
        { "@type": page.isOverview ? "CollectionPage" : "WebPage", "@id": url, url, name: `${page.name} | Ignotec`, description: page.metaDescription, image: base + page.introImage, mainEntity: { "@id": entityId } },
        page.isOverview ? { "@type": "ItemList", "@id": entityId, name: "Startup Enablement", itemListElement: startupPages.map((capability, index) => ({ "@type": "ListItem", position: index + 1, name: capability.name, url: base + startupPath(capability) })) }
            : { "@type": "Service", "@id": entityId, name: page.name, serviceType: "Startup Enablement", category: startupCategories[page.category].title, description: page.summary, url, image: base + page.introImage, provider: { "@id": base + "/#organization" }, mainEntityOfPage: { "@id": url } },
        { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
            { "@type": "ListItem", position: 2, name: "Startup Enablement", item: base + "/startup-enablement" },
            ...(page.slug ? [{ "@type": "ListItem", position: 3, name: page.name, item: url }] : []),
        ] },
        { "@type": "FAQPage", "@id": url + "#faq", mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ] };
}
