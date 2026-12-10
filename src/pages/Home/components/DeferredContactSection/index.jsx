import { lazy, Suspense } from "react";

const ContactSection = lazy(() => import("../../../../components/ContactSection"));

import useDeferredContactSection from "./index.function";

const DeferredContactSection = () => {
    const { containerRef, isNearViewport } = useDeferredContactSection();
    const placeholder = (
        <div className="min-h-160 bg-black" role="status" aria-label="Loading contact form" />
    );
    return (
        <div ref={containerRef}>
            {isNearViewport ? (
                <Suspense fallback={placeholder}>
                    <ContactSection />
                </Suspense>
            ) : (
                placeholder
            )}
        </div>
    );
};

export default DeferredContactSection;
