import { useEffect } from "react";
import { Link } from "react-router-dom";
import ContactSection from "../Home/components/ContactSection";
import contactHero from "../../assets/images/contact-hero.jpg";

const Contact = () => {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = "Contact Us | Ignotec";
        window.scrollTo({ top: 0, behavior: "instant" });
        return () => { document.title = previousTitle; };
    }, []);

    return (
        <main>
            <section className="relative isolate overflow-hidden bg-[#230655] pt-32 pb-16 text-white md:pt-40 md:pb-24">
                <img src={contactHero} alt="" fetchPriority="high" decoding="async" className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-center" />
                <div className="mx-auto max-w-360 px-6 lg:px-14">
                    <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-3 text-xs text-white/70"><Link to="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact us</span></nav>
                    <h1 className="text-4xl leading-tight font-medium tracking-tight sm:text-5xl lg:text-6xl">Get in touch.</h1>
                    <p className="mt-5 max-w-125 text-base leading-7 text-white/80">Great ideas start with a conversation.<br />Let's turn your next challenge into an opportunity.</p>
                </div>
            </section>
            <ContactSection page />
        </main>
    );
};

export default Contact;
