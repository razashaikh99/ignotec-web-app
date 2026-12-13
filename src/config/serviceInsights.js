import { blogGuides } from "./blogGuides.js";
import { serviceGroups, serviceImages } from "./servicePageShared.js";

export function getServiceInsights(page) {
    const group = serviceGroups[page.group];
    return group.insightSlugs.map((slug, index) => {
        const guide = blogGuides.find((article) => article.slug === slug);
        return { ...guide, path: `/insights/blogs/${guide.slug}`, image: serviceImages[group.insightImages[index]] };
    });
}
