import Button from "../../../components/Button";

const BlogsContactCTA = () => (
    <section className="bg-gray-50 px-6 py-20 text-center lg:py-24">
        <div className="mx-auto max-w-240">
            <h2 className="text-3xl leading-tight font-normal tracking-tight text-[#202020] sm:text-4xl lg:text-5xl">How can we help you?</h2>
            <p className="mt-3 text-base leading-7 text-[#303030]">Are you ready to push boundaries and explore new frontiers of innovation?</p>
            <Button to="/contact" variant="footer" showArrow={false} className="mt-7 bg-[#272b40]">Let's work together</Button>
        </div>
    </section>
);

export default BlogsContactCTA;
