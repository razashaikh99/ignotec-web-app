import { useEffect, useRef } from "react";
import usePageSetup from "../../utils/usePageSetup";
import { useLocation } from "react-router-dom";

export default function useServicePage(page) {
    usePageSetup(`${page.name} | Ignotec`);
    const pageRef = useRef(null);
    const { hash } = useLocation();
    useEffect(() => {
        if (!hash) return;
        const frame = requestAnimationFrame(() => {
            const target = document.getElementById(hash.slice(1));
            target?.scrollIntoView({ block: "start", behavior: "instant" });
        });
        return () => cancelAnimationFrame(frame);
    }, [page.slug, hash]);
    useEffect(() => {
        const root = pageRef.current;
        if (!root || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        root.dataset.motion = "ready";
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
        root.querySelectorAll("[data-service-reveal]").forEach((element) => observer.observe(element));
        return () => { observer.disconnect(); delete root.dataset.motion; };
    }, [page.slug]);
    return { pageRef };
}
