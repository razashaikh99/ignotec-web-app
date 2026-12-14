import { aboutPage } from "../config/aboutPage.js";
import { contactEmail, socialLinks } from "../config/contact.js";

export const aboutPath = () => "/about";
export function aboutSchema(_page, origin) {
    const base = new URL(origin).origin;
    return {
        "@context": "https://schema.org",
        "@graph": [
            { "@type": "Organization", "@id": base + "/#organization", name: "Ignotec", url: base, email: contactEmail, description: aboutPage.who.description, sameAs: socialLinks.map((social) => social.href) },
            { "@type": "AboutPage", "@id": base + "/about", url: base + "/about", name: "About Us | Ignotec", description: aboutPage.metaDescription, image: base + aboutPage.introImage, mainEntity: { "@id": base + "/#organization" } },
            { "@type": "BreadcrumbList", itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
                { "@type": "ListItem", position: 2, name: "About Ignotec", item: base + "/about" },
            ] },
        ],
    };
}
