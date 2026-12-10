import { useEffect, useRef, useState } from "react";

export default function useDeferredContactSection() {
    const containerRef = useRef(null);
    const [isNearViewport, setIsNearViewport] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsNearViewport(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "600px" },
        );
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return { containerRef, isNearViewport };
}
