import { featureCard1, featureCard2, featureCard3, featureCard4, featureCard5, featureCard6, featureCard7, heroSlide1, heroSlide2 } from "../assets/images";

export const blogsContent = {
    searchPlaceholder: "Search for blogs...",
    industryLabel: "All industries",
    topicLabel: "All topics",
    emptyMessage: "No blogs match your search. Try another keyword or clear the filters.",
    posts: [
        { id: 1, slug: "retail-seasonal-demand", title: "Best and worst months for retail sales: Understanding seasonal demand", industry: "Retail & CPG", topic: "Data Management", image: featureCard5 },
        { id: 2, slug: "azure-modernization", title: "Beyond lift and shift: A strategic approach to on-premises to Azure modernization", industry: "Technology", topic: "Cloud", image: heroSlide2 },
        { id: 3, slug: "frontier-firms", title: "Frontier firms: A strategic imperative for enterprise leadership in 2026", industry: "Professional Services", topic: "Artificial Intelligence", image: featureCard6 },
        { id: 4, slug: "ai-customer-experiences", title: "How AI is shaping the next generation of customer experiences", industry: "Retail & CPG", topic: "Artificial Intelligence", image: featureCard3 },
        { id: 5, slug: "connected-healthcare", title: "Building connected healthcare experiences through smarter digital platforms", industry: "Healthcare", topic: "Digital Transformation", image: featureCard4 },
        { id: 6, slug: "business-data-insights", title: "From business data to better decisions: Making analytics work for your team", industry: "Professional Services", topic: "Data Management", image: featureCard7 },
        { id: 7, slug: "scalable-software", title: "Designing scalable software for a business that never stands still", industry: "Technology", topic: "Software Engineering", image: featureCard2 },
        { id: 8, slug: "digital-banking", title: "Rethinking digital banking with secure, customer-first technology", industry: "Banking & Financial Services", topic: "Digital Transformation", image: featureCard1 },
        { id: 9, slug: "cloud-security", title: "A practical approach to protecting your business in the cloud", industry: "Technology", topic: "Cloud", image: heroSlide1 },
    ],
};

export const blogIndustries = [...new Set(blogsContent.posts.map((post) => post.industry))];
export const blogTopics = [...new Set(blogsContent.posts.map((post) => post.topic))];
