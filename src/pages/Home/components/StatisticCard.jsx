import Text from "../../../components/Text";
const StatisticCard = ({ item }) => {
    return (
        <div className="flex h-full flex-col items-start">
            {/* Purple Gradient Line */}
            <div className="mb-8 h-0.5 w-42 bg-linear-to-r from-purple-800 to-purple-400" />

            {/* Statistic Value */}
            <Text
                as="h3"
                className="bg-linear-to-r from-purple-800 to-purple-500 bg-clip-text text-6xl leading-tight font-normal tracking-tight text-transparent md:text-7xl lg:text-7xl"
            >
                {item.value}
            </Text>

            {/* Description */}
            <Text className="mt-5 max-w-100 text-xl leading-relaxed font-normal tracking-tight text-black">
                {item.label}
            </Text>
        </div>
    );
};

export default StatisticCard;
