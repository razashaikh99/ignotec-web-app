import Text from "../../../components/Text";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const FeatureCard = ({ item }) => {
    return (
        <Link
            to={item.path}
            className="group relative block h-120 overflow-hidden rounded-xl bg-feature-card sm:h-132 xl:aspect-7/12 xl:h-auto"
        >
            {/* Default Content */}
            <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-20">
                {/* Image */}
                <div className="h-[64%] overflow-hidden">
                    <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </div>

                {/* Content */}
                <div className="p-6">
                    <Text className="text-xs font-medium tracking-[0.18em] text-white/60 uppercase">{item.type}</Text>

                    <Text as="h3" className="mt-4 text-base leading-7 font-semibold text-white">
                        {item.title}
                    </Text>
                </div>
            </div>

            {/* Hover Gradient */}
            <div className="absolute inset-0 translate-y-full bg-linear-to-b from-feature-gradient-start via-feature-gradient-middle to-feature-gradient-end transition-transform duration-500 ease-out group-hover:translate-y-0" />

            {/* Hover Content */}
            <div className="absolute inset-0 z-10 flex translate-y-8 flex-col justify-between p-6 opacity-0 transition-all delay-100 duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <div>
                    <Text className="text-xs font-semibold tracking-[0.18em] text-white/80 uppercase">{item.type}</Text>

                    <Text as="h3" className="mt-5 text-lg leading-8 font-semibold text-white">
                        {item.title}
                    </Text>

                    <Text className="mt-5 text-sm leading-7 text-white/90">{item.description}</Text>
                </div>

                <div className="flex items-center gap-3 text-sm font-semibold text-white">
                    Read more
                    <ArrowRight
                        className="size-5 transition-transform duration-300 group-hover:translate-x-2"
                        strokeWidth={1.7}
                    />
                </div>
            </div>
        </Link>
    );
};

export default FeatureCard;
