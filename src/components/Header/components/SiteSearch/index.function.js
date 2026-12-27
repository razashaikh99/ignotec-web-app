import { useEffect, useRef, useState } from "react";
import { blogArticles, blogPath } from "../../../../config/blogArticles";
import { servicePages } from "../../../../config/servicePages";
import { industryPages } from "../../../../config/industryPages";
import { aboutSections } from "../../../../config/aboutPage";
import { digitalAssetPages } from "../../../../config/digitalAssetPages";
import { startupPages } from "../../../../config/startupPages";
import { allInsightPages } from "../../../../config/insightPages";

const pages = [
    ...allInsightPages.map((page) => ({ title: page.name, path: page.path, category: page.type || "Insights", keywords: page.summary })),
    { title: "Startup Enablement", path: "/startup-enablement", category: "Page", keywords: "launch scale founders product startup" },
    ...startupPages.map((page) => ({ title: page.name, path: `/startup-enablement/${page.slug}`, category: "Startup Enablement", keywords: page.summary })),
    { title: "Digital Assets", path: "/digital-assets", category: "Page", keywords: "business software AI tools resources" },
    ...digitalAssetPages.map((asset) => ({ title: asset.name, path: `/digital-assets/${asset.slug}`, category: "Digital Asset", keywords: asset.summary })),
    { title: "Start Here", path: "/", category: "Page" },
    { title: "About Ignotec", path: "/about", category: "Page", keywords: "company who we are mission values" },
    ...aboutSections.map((section) => ({ title: section.label, path: `/about#${section.id}`, category: "About Ignotec" })),
    { title: "Connect With Us", path: "/contact", category: "Page", keywords: "contact enquiry email" },
    { title: "Blogs & Articles", path: "/insights/blogs", category: "Page", keywords: "insights technology" },
    { title: "Careers at Ignotec", path: "/careers", category: "Page", keywords: "jobs roles teams hiring opportunities internship" },
    { title: "Our services", path: "/services", category: "Page", keywords: "technology digital growth commerce managed IT" },
    ...servicePages.map((service) => ({ title: service.name, path: `/services/${service.slug}`, category: "Service", keywords: service.summary })),
    { title: "Our industries", path: "/industries", category: "Page", keywords: "sector industry solutions" },
    ...industryPages.map((industry) => ({ title: industry.name, path: `/industries/${industry.slug}`, category: "Industry", keywords: industry.summary })),
    ...blogArticles.map((guide) => ({
        title: guide.title,
        path: blogPath(guide),
        category: guide.topic,
        keywords: `${guide.excerpt} ${guide.keywords.join(" ")}`,
    })),
];

export default function useSiteSearch(isOpen, onClose) {
    const [query, setQuery] = useState("");
    const inputRef = useRef(null);
    const dialogRef = useRef(null);
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const results = terms.length ? pages.filter((page) => {
        const text = `${page.title} ${page.category} ${page.keywords || ""}`.toLowerCase();
        return terms.every((term) => text.includes(term));
    }) : [];

    useEffect(() => {
        if (!isOpen) return;
        const previousFocus = document.activeElement;
        // Keep the original header interactive; only the covered page is inert.
        const background = [...document.querySelectorAll("#root main, #root footer")];
        const previousInert = background.map((element) => element.inert);
        const previousOverflow = document.body.style.overflow;
        const previousGutter = document.documentElement.style.scrollbarGutter;
        background.forEach((element) => { element.inert = true; });
        document.documentElement.style.scrollbarGutter = "stable";
        document.body.style.overflow = "hidden";
        const frame = requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
            }
            if (event.key !== "Tab") return;
            const controls = [...document.querySelectorAll('#root header a[href], #root header button:not([disabled]), #site-search a[href], #site-search button:not([disabled]), #site-search input')]
                .filter((element) => !element.closest("[inert]") && element.getClientRects().length);
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault(); last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault(); first?.focus();
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
            document.documentElement.style.scrollbarGutter = previousGutter;
            background.forEach((element, index) => { element.inert = previousInert[index]; });
            const restoreTarget = previousFocus?.isConnected && previousFocus !== document.body && !previousFocus.closest("[inert]")
                ? previousFocus
                : document.querySelector('button[aria-controls="mobile-navigation"]');
            restoreTarget?.focus({ preventScroll: true });
        };
    }, [isOpen, onClose]);

    const submit = (event) => {
        event.preventDefault();
        inputRef.current?.focus();
        if (terms.length) dialogRef.current.querySelector("[data-search-results] a")?.focus();
    };

    return { query, setQuery, inputRef, dialogRef, results, hasQuery: terms.length > 0, submit };
}
