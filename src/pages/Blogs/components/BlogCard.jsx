import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
const ArticleLink = ({ post, children, ...props }) => post.kind === "resource"
 ? <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
 : <Link to={"/insights/blogs/" + post.slug} {...props}>{children}</Link>;
export default function BlogCard({ post }) {
 return <article className="group min-w-0">
 <ArticleLink post={post} aria-label={post.title} className="block overflow-hidden bg-blog-card focus-visible:outline-2 focus-visible:outline-purple-600">
 <img src={post.image} alt="" loading="lazy" decoding="async" className="aspect-3/4 w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
 </ArticleLink>
 <span className="mt-5 inline-block rounded-sm border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-xs text-slate-700">{post.kind === "guide" ? post.topic.toUpperCase() : "EXTERNAL READING"}</span>
 <p className="mt-2 text-xs text-slate-500">{post.sourceName}{post.sourcePublishedAt && <> | <time dateTime={post.sourcePublishedAt}>{post.sourcePublishedAt}</time></>}</p>
 <h2 className="mt-2 text-xl leading-7 font-medium tracking-tight text-blog-ink"><ArticleLink post={post} className="hover:text-purple-700">{post.title}</ArticleLink></h2>
 <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
 <ArticleLink post={post} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blog-date hover:underline">{post.kind === "resource" ? "READ ORIGINAL (EXTERNAL)" : "READ MORE"}<ArrowRight aria-hidden="true" className="size-3.5" /></ArticleLink>
 </article>;
}
