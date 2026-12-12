import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogPath } from "../../../config/blogArticles";
const ArticleLink = ({ post, children, ...props }) => <Link to={blogPath(post)} {...props}>{children}</Link>;
export default function BlogCard({ post }) {
 return <article className="group min-w-0">
 <ArticleLink post={post} aria-label={post.title} className="block overflow-hidden bg-blog-card focus-visible:outline-2 focus-visible:outline-purple-600">
 <img src={post.image} alt={post.imageAlt} width="1024" height="641" loading="lazy" decoding="async" className={`aspect-[16/10] w-full bg-slate-100 transition-transform duration-500 motion-reduce:transition-none ${post.kind === "brief" ? "object-contain" : "object-cover group-hover:scale-105"}`} />
 </ArticleLink>
 <span className="mt-5 inline-block rounded-sm border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-xs text-slate-700">{post.topic.toUpperCase()}</span>
 <p className="mt-2 text-xs text-slate-500">{post.kind === "brief" ? `Industry brief | Source: ${post.sourceName}` : "Ignotec guide"}</p>
 <h2 className="mt-2 text-xl leading-7 font-medium tracking-tight text-blog-ink"><ArticleLink post={post} className="hover:text-purple-700">{post.title}</ArticleLink></h2>
 <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
 <ArticleLink post={post} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blog-date hover:underline">READ MORE<ArrowRight aria-hidden="true" className="size-3.5" /></ArticleLink>
 </article>;
}
