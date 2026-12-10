import Text from "../../../components/Text";
import { blogHero } from "../../../assets/images";

const BlogsHero = () => (
    <section
        aria-labelledby="blogs-title"
        className="relative isolate flex min-h-120 items-center overflow-hidden bg-blogs-background pt-32 pb-16 text-white sm:min-h-150 sm:pt-40 lg:min-h-190 lg:pt-48 lg:pb-20"
    >
        <img
            src={blogHero}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-10 size-full object-cover object-center"
        />
        <div className="mx-auto w-full max-w-440 px-6 sm:px-10 lg:px-16">
            <Text className="mb-6 text-sm font-medium tracking-wider uppercase lg:mb-8 lg:text-base">
                Blogs
            </Text>
            <Text
                as="h1"
                id="blogs-title"
                className="max-w-300 text-[clamp(2.5rem,6.4vw,7.5rem)] leading-tight font-light tracking-tight"
            >
                <span className="lg:block">Tech experts’ latest:</span>{" "}
                <span className="lg:block">Innovations in digital</span>{" "}
                <span className="lg:block">enterprise</span>
            </Text>
        </div>
    </section>
);

export default BlogsHero;
