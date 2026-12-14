import { useParams } from "react-router-dom";
import { blogArticles, getBlogArticle } from "../../../config/blogArticles";
import { blogWordCount } from "../../../utils/blogSeo";
import usePageSetup from "../../../utils/usePageSetup";

import redirects from "../../../config/blogRedirects.json";

export default function useBlogDetail() {
    const { slug } = useParams();
    const redirectSlug = redirects[slug];
    const article = getBlogArticle(slug);
    usePageSetup(article ? `${article.title} | Ignotec` : "Article not found | Ignotec");
    const relatedGuide = article?.relatedGuideSlug ? getBlogArticle(article.relatedGuideSlug) : null;
    const related = article ? blogArticles.filter((post) => post.kind === "guide" && post.slug !== slug && post.topic === article.topic).slice(0, 3) : [];
    return { article, slug, redirectSlug, relatedGuide, related, readingMinutes: article ? Math.max(1, Math.ceil(blogWordCount(article) / 200)) : 0 };
}
