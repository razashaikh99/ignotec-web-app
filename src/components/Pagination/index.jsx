const Pagination = ({ currentPage, totalPages, onPageChange, label }) => {
    const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
    const pages = Array.from({ length: Math.min(5, totalPages) }, (_, index) => start + index);
    const buttonClass =
        "min-h-9 min-w-9 rounded border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-500 transition-colors hover:border-purple-400 hover:text-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 disabled:cursor-default disabled:opacity-40";

    return (
        <nav aria-label={label} className="mt-16 flex flex-wrap items-center gap-2 lg:mt-24">
            {currentPage > 1 && (
                <button type="button" onClick={() => onPageChange(currentPage - 1)} className={buttonClass}>
                    « Previous
                </button>
            )}
            {start > 1 && (
                <>
                    <button
                        type="button"
                        aria-label="Go to page 1"
                        onClick={() => onPageChange(1)}
                        className={buttonClass}
                    >
                        1
                    </button>
                    {start > 2 && (
                        <span aria-hidden="true" className="text-xs text-slate-400">
                            …
                        </span>
                    )}
                </>
            )}
            {pages.map((page) => (
                <button
                    key={page}
                    type="button"
                    aria-label={`Go to page ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                    onClick={() => onPageChange(page)}
                    className={`${buttonClass} ${currentPage === page ? "border-purple-600! bg-purple-600! text-white!" : ""}`}
                >
                    {page}
                </button>
            ))}
            {pages.at(-1) < totalPages && (
                <span aria-hidden="true" className="text-xs text-slate-400">
                    …
                </span>
            )}
            <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className={buttonClass}
            >
                Next
            </button>
            <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(totalPages)}
                className={buttonClass}
            >
                Last »
            </button>
        </nav>
    );
};

export default Pagination;
