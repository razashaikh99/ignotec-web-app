import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X } from "lucide-react";
import { footerColumns } from "../../../../config/footer";
import useSiteSearch from "./index.function";

const quickLinks = footerColumns.find((column) => column.title === "Quick Links")?.links || [];

export default function SiteSearch({ isOpen, onClose }) {
    const { query, setQuery, inputRef, dialogRef, results, hasQuery, submit } = useSiteSearch(isOpen, onClose);
    return createPortal(
        <div
            ref={dialogRef}
            id="site-search"
            role="dialog"
            aria-label="Search Ignotec"
            aria-hidden={!isOpen}
            inert={!isOpen}
            className={`site-search fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-[#25293d] text-white md:top-22 ${isOpen ? "site-search-open" : "site-search-closed"}`}
        >
            <button type="button" onClick={onClose} aria-label="Close search" className="absolute top-4 right-6 flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white lg:right-14"><X className="size-5" /></button>
            <div className="site-search-content mx-auto max-w-360 px-6 pt-16 pb-16 md:pt-28 lg:px-10 lg:pt-36 xl:px-14">
                <form role="search" aria-label="Search website" onSubmit={submit} className="flex items-center gap-4 border-b border-white/20 pb-4 md:gap-7">
                    <button type="submit" aria-label="Search website" className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"><Search aria-hidden="true" className="size-7 md:size-9" strokeWidth={1.7} /></button>
                    <label htmlFor="site-search-query" className="sr-only">Search pages and articles</label>
                    <input ref={inputRef} id="site-search-query" type="search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" className="min-w-0 flex-1 bg-transparent py-2 text-2xl leading-tight text-white outline-none placeholder:text-white/40 sm:text-3xl md:text-4xl" />
                </form>
                <div className={`mt-12 grid gap-12 md:mt-18 md:gap-20 ${hasQuery ? "md:grid-cols-[1.2fr_1fr]" : "grid-cols-1"}`}>
                    <div data-search-results className={hasQuery ? "" : "hidden"}>
                        {hasQuery && <>
                            <p role="status" aria-live="polite" className="text-sm text-white/60">{results.length ? `${results.length} results for “${query.trim()}”` : `No results for “${query.trim()}”. Try SEO, AI, cloud or contact.`}</p>
                            <ul className="mt-5 divide-y divide-white/10">{results.map((result) => <li key={result.path}><Link to={result.path} onClick={onClose} className="group flex items-center justify-between gap-5 py-4 focus-visible:outline-2 focus-visible:outline-white"><span><span className="mb-1 block text-xs uppercase tracking-wide text-white/50">{result.category}</span><span className="text-base leading-7 md:text-lg">{result.title}</span></span><ArrowRight aria-hidden="true" className="size-4 shrink-0 text-purple-300 transition-transform group-hover:translate-x-1" /></Link></li>)}</ul>
                        </>}
                    </div>
                    <nav aria-label="Quick links" className="mx-auto w-fit text-center">
                        <h2 className="text-sm font-semibold uppercase md:text-base">Quick Links</h2>
                        <ul className="mt-6 space-y-5 md:mt-8 md:space-y-6">{quickLinks.map(([label, path]) => <li key={label}><Link to={path} onClick={onClose} className="group inline-flex items-center gap-5 text-lg leading-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:text-xl">{label}<ArrowRight aria-hidden="true" className="size-4 text-purple-300 transition-transform group-hover:translate-x-1" /></Link></li>)}</ul>
                    </nav>
                </div>
            </div>
        </div>, document.body,
    );
}
