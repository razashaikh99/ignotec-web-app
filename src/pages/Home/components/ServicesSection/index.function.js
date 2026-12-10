import { useRef } from "react";

export default function useServicesSection() {
    const swiperRef = useRef(null);
    const showNextService = () => swiperRef.current?.slideNext();
    const setSwiper = (swiper) => {
        swiperRef.current = swiper;
    };
    return { showNextService, setSwiper };
}
