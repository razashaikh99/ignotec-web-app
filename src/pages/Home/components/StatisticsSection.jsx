import Text from "../../../components/Text";
import SectionContainer from "../../../components/SectionContainer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import StatisticCard from "./StatisticCard";
import { statisticsContent } from "../../../config";

const StatisticsSection = () => {
    const { title, description, stats } = statisticsContent;

    return (
        <section className="w-full bg-white py-16 md:py-20 lg:py-24">
            <SectionContainer>
                {/* Heading */}
                <div className="mb-14 max-w-240 md:mb-16">
                    <Text
                        as="h2"
                        className="max-w-145 text-2xl leading-tight font-semibold tracking-tight text-black sm:text-3xl lg:text-4xl"
                    >
                        {title}
                    </Text>

                    <Text className="mt-6 text-base leading-7 text-gray-800 md:text-lg">{description}</Text>
                </div>

                {/* Statistics Carousel */}
                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={1}
                    spaceBetween={24}
                    slidesPerGroup={1}
                    rewind
                    watchOverflow
                    speed={1000}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 32,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 48,
                        },
                    }}
                    className="w-full cursor-grab"
                >
                    {stats.map((item) => (
                        <SwiperSlide key={item.id} className="h-auto!">
                            <StatisticCard item={item} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </SectionContainer>
        </section>
    );
};

export default StatisticsSection;
