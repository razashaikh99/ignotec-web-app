import BlogMetadata from "./components/BlogMetadata";
import useBlogs from "./index.function";
import BlogsHero from "./components/BlogsHero";
import BlogsSection from "./components/BlogsSection";
import BlogsContactCTA from "./components/BlogsContactCTA";

const Blogs = () => {
    useBlogs();

    return (
        <main>
            <BlogMetadata title="Technology, SEO, AEO & GEO Insights | Ignotec" description="Explore Ignotec guides on software engineering, SEO, AEO, GEO, AI automation, digital commerce and managed IT, alongside attributed industry reading." />
            <BlogsHero />
            <BlogsSection />
            <BlogsContactCTA />
        </main>
    );
};

export default Blogs;
