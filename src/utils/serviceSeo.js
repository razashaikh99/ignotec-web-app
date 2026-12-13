import { servicePages } from "../config/servicePages.js";
import { serviceGroups } from "../config/servicePageShared.js";

export const servicePath = (page) => page.slug ? `/services/${page.slug}` : "/services";

export function serviceSchema(page, origin) {
    const base = new URL(origin).origin;
    const url = base + servicePath(page);
    const organisationId = `${base}/#organization`;
    const breadcrumb = [
        { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
        { "@type": "ListItem", position: 2, name: "Services", item: base + "/services" },
        ...(page.slug ? [{ "@type": "ListItem", position: 3, name: page.name, item: url }] : []),
    ];
    return {
        "@context": "https://schema.org",
        "@graph": [
            { "@type": "Organization", "@id": organisationId, name: "Ignotec", url: base, email: "info@ignotec.com" },
            { "@type": "WebPage", "@id": url, url, name: `${page.name} | Ignotec`, description: page.metaDescription, mainEntity: { "@id": `${url}#service` } },
            page.isOverview ? {
                "@type": "ItemList", "@id": `${url}#service`, name: "Ignotec services",
                itemListElement: servicePages.map((service, index) => ({ "@type": "ListItem", position: index + 1, name: service.name, url: base + servicePath(service) })),
            } : {
                "@type": "Service", "@id": `${url}#service`, name: page.name, serviceType: page.name,
                category: serviceGroups[page.group].title, description: page.summary, url,
                image: base + page.introImage, provider: { "@id": organisationId },
                mainEntityOfPage: { "@id": url },
            },
            { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: breadcrumb },
            { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
        ],
    };
}
