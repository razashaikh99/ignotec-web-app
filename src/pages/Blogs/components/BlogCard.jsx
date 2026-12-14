import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogPath } from "../../../config/blogArticles";
const ArticleLink = ({ post, children, ...props }) => (
  <Link to={blogPath(post)} {...props}>
    {children}
  </Link>
);
export default function BlogCard({ post }) {
  return (
    <article className="group min-w-0 rounded-2xl border border-gray-200 bg-white p-3 pb-5 sm:p-4 sm:pb-6">
      <ArticleLink
        post={post}
        aria-label={post.title}
        className="block overflow-hidden rounded-xl bg-blog-card focus-visible:outline-2 focus-visible:outline-purple-600"
      >
        <img
          src={post.image}
          alt={post.imageAlt}
          width="1600"
          height="1000"
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
        />
      </ArticleLink>
      <span className="mt-5 inline-block rounded-full border border-black-200 bg-green-800/60 px-4 py-0.5 text-xs text-white">
        {post.topic.toUpperCase()}
      </span>
      <p className="mt-2 text-xs text-slate-500">
        {post.kind === "guide" ? "Ignotec guide" : "Ignotec insight"}
      </p>
      <h2 className="mt-2 text-xl leading-7 font-medium tracking-tight text-blog-ink">
        <ArticleLink post={post} className="hover:text-purple-700">
          {post.title}
        </ArticleLink>
      </h2>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
        {post.excerpt}
      </p>
      <ArticleLink
        post={post}
        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blog-date hover:underline"
      >
        READ MORE
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </ArticleLink>
    </article>
  );
}
