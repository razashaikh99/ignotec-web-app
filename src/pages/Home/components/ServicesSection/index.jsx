import Text from "../../../../components/Text";
import SectionContainer from "../../../../components/SectionContainer";
import Button from "../../../../components/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { servicesContent } from "../../../../config";
import ServiceCard from "../ServiceCard";

import useServicesSection from "./index.function";

const ServicesSection = () => {
    const { showNextService, setSwiper } = useServicesSection();
    const { title, buttonText, cards } = servicesContent;

    return (
        <section className="overflow-hidden bg-linear-to-b from-white via-services-gradient to-white py-16 lg:py-24">
            <SectionContainer>
                <div className="mb-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center lg:mb-16">
                    <Text as="h2" className="text-2xl font-semibold tracking-tight text-black lg:text-3xl">
                        {title}
                    </Text>
                    <Button
                        variant="text"
                        onClick={showNextService}
                        aria-label="Show next services"
                        aria-controls="services-carousel"
                        iconClassName="size-4"
                        className="text-left"
                    >
                        {buttonText}
                    </Button>
                </div>
                <Swiper
                    id="services-carousel"
                    onSwiper={setSwiper}
                    slidesPerView="auto"
                    spaceBetween={24}
                    slidesPerGroup={1}
                    rewind
                    speed={650}
                    className="overflow-visible! cursor-grab active:cursor-grabbing"
                >
                    {cards.map((item) => (
                        <SwiperSlide key={item.id} className="w-72! sm:w-80! xl:w-76! 2xl:w-96!">
                            <ServiceCard item={item} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </SectionContainer>
        </section>
    );
};

export default ServicesSection;
