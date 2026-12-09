import { useId, useRef, useState } from "react";
import { Search } from "lucide-react";
import Button from "../../../components/Button";
import { blogsContent, blogIndustries, blogTopics } from "../../../config/blogs";
import BlogCard from "./BlogCard";
import BlogPagination from "./BlogPagination";
import BlogFilterSelect from "./BlogFilterSelect";

const emptyFilters = { query: "", industry: "", topic: "" };

const BlogsSection = () => {
    const id = useId();
    const resultsRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [draft, setDraft] = useState(emptyFilters);
    const [filters, setFilters] = useState(emptyFilters);
    const { posts, searchPlaceholder, industryLabel, topicLabel, emptyMessage } = blogsContent;
    const filteredPosts = posts.filter((post) => (
        (!filters.industry || post.industry === filters.industry) &&
        (!filters.topic || post.topic === filters.topic) &&
        `${post.title} ${post.industry} ${post.topic}`.toLowerCase().includes(filters.query.trim().toLowerCase())
    ));
    const hasFilters = Object.values(filters).some(Boolean);
    const pageSize = 9;
    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
    const visiblePosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const changePage = (page) => {
        setCurrentPage(Math.max(1, Math.min(page, totalPages)));
        resultsRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
        resultsRef.current?.focus({ preventScroll: true });
    };
    const update = (name, value) => setDraft((previous) => ({ ...previous, [name]: value }));
    const controlClass = "h-12 min-w-0 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-700 shadow-sm outline-none transition-colors hover:border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

    return (
        <section aria-label="Blog articles" className="bg-white pt-12 pb-20 lg:pt-16 lg:pb-28">
            <div className="mx-auto max-w-360 px-6 lg:px-14">
                <form role="search" aria-label="Search blogs" onSubmit={(event) => { event.preventDefault(); setFilters({ ...draft }); setCurrentPage(1); }} className="mb-12 grid gap-3 sm:grid-cols-2 lg:mb-20 lg:flex lg:justify-end">
                    <div className="relative lg:w-60">
                        <label htmlFor={`${id}-query`} className="sr-only">Search blogs</label>
                        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-500" />
                        <input id={`${id}-query`} type="search" value={draft.query} onChange={(event) => update("query", event.target.value)} placeholder={searchPlaceholder} className={`${controlClass} w-full pl-10`} />
                    </div>
                    <BlogFilterSelect id={`${id}-industry`} label="Industry" placeholder={industryLabel} options={blogIndustries} value={draft.industry} onChange={(value) => update("industry", value)} />
                    <BlogFilterSelect id={`${id}-topic`} label="Topic" placeholder={topicLabel} options={blogTopics} value={draft.topic} onChange={(value) => update("topic", value)} />
                    <Button type="submit" variant="footer" showArrow={false} className="bg-[#272b40]">Search</Button>
                </form>
                {hasFilters && (
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <p role="status" className="text-sm text-slate-600">{filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"} found</p>
                        <button type="button" onClick={() => { setDraft(emptyFilters); setFilters(emptyFilters); setCurrentPage(1); }} className="text-sm text-purple-700 underline underline-offset-4">Clear filters</button>
                    </div>
                )}
                {filteredPosts.length ? (
                    <div ref={resultsRef} tabIndex={-1} aria-label={`Blog articles, page ${currentPage} of ${totalPages}`} className="grid scroll-mt-6 grid-cols-1 gap-x-6 gap-y-12 outline-none sm:grid-cols-2 lg:grid-cols-3">
                        {visiblePosts.map((post) => <BlogCard key={post.id} post={post} />)}
                    </div>
                ) : <p className="rounded-2xl bg-slate-50 px-6 py-16 text-center text-slate-600">{emptyMessage}</p>}
                {filteredPosts.length > 0 && <BlogPagination currentPage={currentPage} totalPages={totalPages} onPageChange={changePage} />}
            </div>
        </section>
    );
};

export default BlogsSection;
