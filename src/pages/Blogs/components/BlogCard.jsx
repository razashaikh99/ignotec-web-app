import Text from "../../../components/Text";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const BlogCard = ({ post }) => (
    <article className="group min-w-0">
        <Link
            to={`/insights/blogs/${post.slug}`}
            aria-label={post.title}
            className="block overflow-hidden bg-blog-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600"
        >
            <img
                src={post.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-3/4 w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
        </Link>
        <span className="mt-5 inline-block rounded-sm border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-xs text-slate-700">
            BLOG
        </span>
        <Text as="h2" className="mt-2 text-xl leading-7 font-medium tracking-tight text-blog-ink">
            <Link to={`/insights/blogs/${post.slug}`} className="hover:text-purple-700">
                {post.title}
            </Link>
        </Text>
        <Link
            to={`/insights/blogs/${post.slug}`}
            className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blog-date underline decoration-transparent underline-offset-4 hover:decoration-current"
        >
            READ MORE{" "}
            <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-1"
            />
        </Link>
    </article>
);

export default BlogCard;
