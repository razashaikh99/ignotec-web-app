import Text from "../../../components/Text";
import Button from "../../../components/Button";

const BlogsContactCTA = () => (
    <section className="bg-gray-50 px-6 py-20 text-center lg:py-24">
        <div className="mx-auto max-w-240">
            <Text
                as="h2"
                className="text-3xl leading-tight font-normal tracking-tight text-blog-ink sm:text-4xl lg:text-5xl"
            >
                How can we help you?
            </Text>
            <Text className="mt-3 text-base leading-7 text-cta-ink">
                Are you ready to push boundaries and explore new frontiers of innovation?
            </Text>
            <Button to="/contact" variant="footer" showArrow={false} className="mt-7 bg-cta">
                Let's work together
            </Button>
        </div>
    </section>
);

export default BlogsContactCTA;
