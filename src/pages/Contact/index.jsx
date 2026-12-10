import Text from "../../components/Text";
import SectionContainer from "../../components/SectionContainer";
import useContact from "./index.function";
import { Link } from "react-router-dom";
import ContactSection from "../../components/ContactSection";
import { contactHero } from "../../assets/images";

const Contact = () => {
    useContact();

    return (
        <main>
            <section className="relative isolate overflow-hidden bg-contact-hero pt-32 pb-16 text-white md:pt-40 md:pb-24">
                <img
                    src={contactHero}
                    alt=""
                    fetchPriority="high"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-center"
                />
                <SectionContainer>
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-7 flex items-center gap-3 text-xs text-white/70"
                    >
                        <Link to="/" className="hover:text-white">
                            Home
                        </Link>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">Contact us</span>
                    </nav>
                    <Text
                        as="h1"
                        className="text-4xl leading-tight font-medium tracking-tight sm:text-5xl lg:text-6xl"
                    >
                        Get in touch.
                    </Text>
                    <Text className="mt-5 max-w-125 text-base leading-7 text-white/80">
                        Great ideas start with a conversation.
                        <br />
                        Let's turn your next challenge into an opportunity.
                    </Text>
                </SectionContainer>
            </section>
            <ContactSection page />
        </main>
    );
};

export default Contact;
