import { useEffect, useRef } from "react";
import { useSwiperSlide } from "swiper/react";

const HeroVideo = ({ src, poster }) => {
    const videoRef = useRef(null);
    const { isActive } = useSwiperSlide();

    useEffect(() => {
        const video = videoRef.current;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const syncPlayback = () => {
            if (isActive && !document.hidden && !motion.matches) {
                video.play().catch(() => { /* Keep the poster visible if autoplay is unavailable. */ });
            } else video.pause();
        };
        syncPlayback();
        document.addEventListener("visibilitychange", syncPlayback);
        motion.addEventListener("change", syncPlayback);
        return () => {
            video.pause();
            document.removeEventListener("visibilitychange", syncPlayback);
            motion.removeEventListener("change", syncPlayback);
        };
    }, [isActive]);

    return <video ref={videoRef} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}
        className="pointer-events-none absolute inset-0 size-full object-cover object-center" />;
};

export default HeroVideo;
