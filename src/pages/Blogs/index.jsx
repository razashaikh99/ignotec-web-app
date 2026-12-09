import { useEffect } from "react";
import BlogsHero from "./components/BlogsHero";
import BlogsSection from "./components/BlogsSection";
import BlogsContactCTA from "./components/BlogsContactCTA";

const Blogs = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Blogs | Ignotec";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main>
      <BlogsHero />
      <BlogsSection />
      <BlogsContactCTA />
    </main>
  );
};

export default Blogs;
