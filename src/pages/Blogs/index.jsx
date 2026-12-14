import BlogMetadata from "./components/BlogMetadata";
import useBlogs from "./index.function";
import BlogsHero from "./components/BlogsHero";
import BlogsSection from "./components/BlogsSection";
import BlogsContactCTA from "./components/BlogsContactCTA";

const Blogs = () => {
    useBlogs();

    return (
        <main>
            <BlogMetadata title="Technology, SEO, AEO & GEO Insights | Ignotec" description="Explore Ignotec guides and original business insights on software engineering, SEO, AEO, GEO, AI automation, digital commerce and managed IT." />
            <BlogsHero />
            <BlogsSection />
            <BlogsContactCTA />
        </main>
    );
};

export default Blogs;
