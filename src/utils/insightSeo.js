import { insightEntryGroups } from "../config/insightEntries.js";
export const insightPath = (page) => page.path;
export function insightSchema(page, origin) {
    const base = new URL(origin).origin;
    const url = base + page.path;
    const group = page.isEntry ? insightEntryGroups[page.category] : null;
    return { "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": base + "/#organization", name: "Ignotec", url: base, email: "info@ignotec.com" },
        page.isEntry ? { "@type": "Article", "@id": url, url, headline: page.name, description: page.metaDescription, image: base + page.introImage, genre: page.type, author: { "@id": base + "/#organization" }, publisher: { "@id": base + "/#organization" }, ...(page.updatedAt ? { dateModified: page.updatedAt } : {}) }
            : { "@type": "CollectionPage", "@id": url, url, name: page.name, description: page.metaDescription, mainEntity: { "@type": "ItemList", itemListElement: page.cards.map((card, index) => ({ "@type": "ListItem", position: index + 1, name: card.title, url: base + card.path })) } },
        { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
            { "@type": "ListItem", position: 2, name: "Insights", item: base + "/insights" },
            ...(group ? [{ "@type": "ListItem", position: 3, name: group.label, item: base + group.path }] : []),
            ...(page.path !== "/insights" ? [{ "@type": "ListItem", position: group ? 4 : 3, name: page.name, item: url }] : []),
        ] },
    ] };
}
