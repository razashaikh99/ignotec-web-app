import { useId, useRef, useState } from "react";
import { blogsContent } from "../../../../config/blogs";

const emptyFilters = { query: "", industry: "", topic: "" };

export default function useBlogsSection() {
    const id = useId();
    const resultsRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [draft, setDraft] = useState(emptyFilters);
    const [filters, setFilters] = useState(emptyFilters);
    const { posts } = blogsContent;
    const filteredPosts = posts.filter(
        (post) =>
            (!filters.industry || post.industry === filters.industry) &&
            (!filters.topic || post.topic === filters.topic) &&
            `${post.title} ${post.industry} ${post.topic} ${post.excerpt} ${post.sourceName} ${(post.keywords || []).join(" ")}`
                .toLowerCase()
                .includes(filters.query.trim().toLowerCase()),
    );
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

    const submitFilters = (event) => {
        event.preventDefault();
        setFilters({ ...draft });
        setCurrentPage(1);
    };

    const clearFilters = () => {
        setDraft(emptyFilters);
        setFilters(emptyFilters);
        setCurrentPage(1);
    };

    return {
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
    };
}
