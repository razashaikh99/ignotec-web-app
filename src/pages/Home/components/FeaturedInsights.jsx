import Text from "../../../components/Text";
import SectionContainer from "../../../components/SectionContainer";
import { featuredInsights } from "../../../config";
import FeatureCard from "./FeatureCard";

const FeaturedInsights = () => {
    return (
        <section className="bg-white py-20 lg:py-28">
            <SectionContainer>
                <Text as="h2" className="mb-10 text-3xl font-semibold tracking-tight text-black sm:text-4xl">
                    Featured insights
                </Text>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {featuredInsights.map((item) => (
                        <FeatureCard key={item.id} item={item} />
                    ))}
                </div>
            </SectionContainer>
        </section>
    );
};

export default FeaturedInsights;
