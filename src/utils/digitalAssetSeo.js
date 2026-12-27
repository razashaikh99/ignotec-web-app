import { digitalAssetPages, digitalAssetCategories } from "../config/digitalAssetPages.js";

export const digitalAssetPath = (page) => page.slug ? `/digital-assets/${page.slug}` : "/digital-assets";
export function digitalAssetSchema(page, origin) {
    const base = new URL(origin).origin;
    const url = base + digitalAssetPath(page);
    return { "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": base + "/#organization", name: "Ignotec", url: base, email: "info@ignotec.com" },
        { "@type": "CollectionPage", "@id": url, url, name: `${page.name} | Ignotec`, description: page.metaDescription, image: base + page.introImage, about: { "@type": "Thing", name: page.isOverview ? "Digital Assets" : digitalAssetCategories[page.category].title }, mainEntity: { "@id": url + "#capabilities" } },
        { "@type": "ItemList", "@id": url + "#capabilities", name: page.name, itemListElement: page.isOverview
            ? digitalAssetPages.map((asset, index) => ({ "@type": "ListItem", position: index + 1, name: asset.name, url: base + digitalAssetPath(asset) }))
            : page.offerings.map((offering, index) => ({ "@type": "ListItem", position: index + 1, name: offering.title, description: offering.description })) },
        { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
            { "@type": "ListItem", position: 2, name: "Digital Assets", item: base + "/digital-assets" },
            ...(page.slug ? [{ "@type": "ListItem", position: 3, name: page.name, item: url }] : []),
        ] },
        { "@type": "FAQPage", "@id": url + "#faq", mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ] };
}
