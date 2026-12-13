import { useEffect, useId, useRef, useState } from "react";

export default function useFeaturedInsights(count) {
    const id = useId();
    const sectionRef = useRef(null);
    const [active, setActive] = useState(0);
    const [inView, setInView] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [stopped, setStopped] = useState(false);
    const paused = hovered || focused || stopped || !inView;
    useEffect(() => {
        if (!window.IntersectionObserver) return;
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);
    useEffect(() => {
        if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = setInterval(() => { if (!document.hidden) setActive((previous) => (previous + 1) % count); }, 8000);
        return () => clearInterval(timer);
    }, [paused, count, active]);
    const handleKeys = (event, index) => {
        let next;
        if (event.key === "ArrowRight") next = (index + 1) % count;
        if (event.key === "ArrowLeft") next = (index - 1 + count) % count;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = count - 1;
        if (next === undefined) return;
        event.preventDefault();
        setActive(next);
        sectionRef.current.querySelectorAll('[role="tab"]')[next].focus();
    };
    return { id, sectionRef, active, setActive, setHovered, setFocused, stopped, setStopped, paused, handleKeys };
}
