import { industryPages } from "../config/industryPages.js";

export const industryPath = (page) => page.slug ? `/industries/${page.slug}` : "/industries";
export function industrySchema(page, origin) {
    const base = new URL(origin).origin;
    const url = base + industryPath(page);
    const organisationId = base + "/#organization";
    return {
        "@context": "https://schema.org",
        "@graph": [
            { "@type": "Organization", "@id": organisationId, name: "Ignotec", url: base, email: "info@ignotec.com" },
            { "@type": "WebPage", "@id": url, url, name: `${page.name} | Ignotec`, description: page.metaDescription, mainEntity: { "@id": url + "#capabilities" } },
            page.isOverview ? { "@type": "ItemList", "@id": url + "#capabilities", name: "Ignotec industries", itemListElement: industryPages.map((industry, index) => ({ "@type": "ListItem", position: index + 1, name: industry.name, url: base + industryPath(industry) })) }
                : { "@type": "Service", "@id": url + "#capabilities", name: `Technology solutions for ${page.name}`, serviceType: "Industry technology solutions", category: page.name, description: page.summary, url, image: base + page.introImage, provider: { "@id": organisationId }, mainEntityOfPage: { "@id": url } },
            { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
                { "@type": "ListItem", position: 2, name: "Industries", item: base + "/industries" },
                ...(page.slug ? [{ "@type": "ListItem", position: 3, name: page.name, item: url }] : []),
            ] },
            { "@type": "FAQPage", "@id": url + "#faq", mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
        ],
    };
}
