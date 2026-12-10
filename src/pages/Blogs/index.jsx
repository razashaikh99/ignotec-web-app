import useBlogs from "./index.function";
import BlogsHero from "./components/BlogsHero";
import BlogsSection from "./components/BlogsSection";
import BlogsContactCTA from "./components/BlogsContactCTA";

const Blogs = () => {
    useBlogs();

    return (
        <main>
            <BlogsHero />
            <BlogsSection />
            <BlogsContactCTA />
        </main>
    );
};

export default Blogs;
