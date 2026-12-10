import { featureCard1, featureCard2, featureCard3, featureCard4, featureCard5, featureCard6, featureCard7, heroSlide1, heroSlide2 } from "../assets/images";
import resources from "./blogResources.json";
import { blogGuides } from "./blogGuides";
const images = [featureCard5, heroSlide2, featureCard6, featureCard3, featureCard4, featureCard7, featureCard2, featureCard1, heroSlide1];
function classify(title) {
 if (/seo|search|aeo|geo\b/i.test(title)) return "SEO, AEO & GEO";
 if (/shopify|commerce|woocommerce|store/i.test(title)) return "Digital Commerce";
 if (/software|development|website|web design|saas/i.test(title)) return "Software Engineering";
 if (/crm|automation|workflow/i.test(title)) return "Business Automation";
 if (/artificial|\bai\b/i.test(title)) return "Artificial Intelligence";
 if (/cloud|security|infrastructure/i.test(title)) return "Cloud & IT";
 return "Digital Marketing";
}
export const blogsContent = {
 searchPlaceholder: "Search articles or sources...", industryLabel: "All industries", topicLabel: "All topics",
 emptyMessage: "No articles match your search. Try another keyword or clear the filters.",
 posts: [
 ...blogGuides.map((guide,index) => ({...guide, id: "ignotec-" + guide.slug, kind: "guide", sourceName: "Ignotec", image: images[index % images.length]})),
 ...resources.map((post,index) => ({...post, kind: "resource", topic: classify(post.title), industry: "Cross-industry", image: images[index % images.length], excerpt: "External reading from " + post.sourceName + ". Read the original article on the publisher's website."})),
 ],
};
export const blogIndustries = [...new Set(blogsContent.posts.map(post => post.industry))].sort();
export const blogTopics = [...new Set(blogsContent.posts.map(post => post.topic))].sort();
