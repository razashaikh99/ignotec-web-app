import { blogArticles } from "./blogArticles";
export const blogsContent = {
 searchPlaceholder: "Search articles or sources...", industryLabel: "All industries", topicLabel: "All topics",
 emptyMessage: "No articles match your search. Try another keyword or clear the filters.",
 posts: blogArticles,
};
export const blogIndustries = [...new Set(blogsContent.posts.map(post => post.industry))].sort();
export const blogTopics = [...new Set(blogsContent.posts.map(post => post.topic))].sort();
