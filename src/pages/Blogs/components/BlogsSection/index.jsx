import Text from "../../../../components/Text";
import InputField from "../../../../components/InputField";
import SectionContainer from "../../../../components/SectionContainer";
import useBlogsSection from "./index.function";
import { Search } from "lucide-react";
import Button from "../../../../components/Button";
import { blogsContent, blogIndustries, blogTopics } from "../../../../config/blogs";
import BlogCard from "../BlogCard";
import Pagination from "../../../../components/Pagination";
import BlogFilterSelect from "../BlogFilterSelect";

const BlogsSection = () => {
    const {
        id,
        resultsRef,
        currentPage,
        draft,
        filteredPosts,
        hasFilters,
        totalPages,
        visiblePosts,
        changePage,
        update,
        submitFilters,
        clearFilters,
    } = useBlogsSection();
    const { searchPlaceholder, industryLabel, topicLabel, emptyMessage } = blogsContent;
    const controlClass =
        "h-12 min-w-0 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-700 shadow-sm outline-none transition-colors hover:border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

    return (
        <section aria-label="Blog articles" className="bg-white pt-12 pb-20 lg:pt-16 lg:pb-28">
            <SectionContainer>
                <div className="mb-8 max-w-3xl">
                    <h2 className="text-2xl font-semibold text-slate-950">Ignotec guides & industry reading</h2>
                    <p className="mt-3 text-sm leading-6 text-slate-600">Explore practical guides on technology and digital growth, alongside our source-attributed summaries of industry articles. Read every guide and brief here on Ignotec.</p>
                    <p className="mt-2 text-sm text-slate-500">{blogsContent.posts.filter((post) => post.kind === "guide").length} Ignotec guides | {blogsContent.posts.filter((post) => post.kind === "brief").length} industry briefs</p>
                </div>
                <form
                    role="search"
                    aria-label="Search blogs"
                    onSubmit={submitFilters}
                    className="mb-12 grid gap-3 sm:grid-cols-2 lg:mb-20 lg:flex lg:justify-end"
                >
                    <div className="relative lg:w-60">
                        <label htmlFor={`${id}-query`} className="sr-only">
                            Search blogs
                        </label>
                        <Search
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-500"
                        />
                        <InputField
                            id={`${id}-query`}
                            type="search"
                            value={draft.query}
                            onChange={(event) => update("query", event.target.value)}
                            placeholder={searchPlaceholder}
                            className={`${controlClass} w-full pl-10`}
                        />
                    </div>
                    <BlogFilterSelect
                        id={`${id}-industry`}
                        label="Industry"
                        placeholder={industryLabel}
                        options={blogIndustries}
                        value={draft.industry}
                        onChange={(value) => update("industry", value)}
                    />
                    <BlogFilterSelect
                        id={`${id}-topic`}
                        label="Topic"
                        placeholder={topicLabel}
                        options={blogTopics}
                        value={draft.topic}
                        onChange={(value) => update("topic", value)}
                    />
                    <Button type="submit" variant="footer" showArrow={false} className="bg-cta">
                        Search
                    </Button>
                </form>
                {hasFilters && (
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <Text role="status" className="text-sm text-slate-600">
                            {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"} found
                        </Text>
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="text-sm text-purple-700 underline underline-offset-4"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
                {filteredPosts.length ? (
                    <div
                        ref={resultsRef}
                        tabIndex={-1}
                        aria-label={`Blog articles, page ${currentPage} of ${totalPages}`}
                        className="grid scroll-mt-6 grid-cols-1 gap-x-6 gap-y-12 outline-none sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {visiblePosts.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                ) : (
                    <Text className="rounded-2xl bg-slate-50 px-6 py-16 text-center text-slate-600">
                        {emptyMessage}
                    </Text>
                )}
                {filteredPosts.length > 0 && (
                    <Pagination
                        label="Blog pagination"
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={changePage}
                    />
                )}
            </SectionContainer>
        </section>
    );
};

export default BlogsSection;
