import { useEffect } from "react";

export default function usePageSetup(title) {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = title;
        window.scrollTo({ top: 0, behavior: "instant" });
        return () => {
            document.title = previousTitle;
        };
    }, [title]);
}
