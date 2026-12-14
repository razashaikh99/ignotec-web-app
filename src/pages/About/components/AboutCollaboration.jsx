import SectionContainer from "../../../components/SectionContainer";
import Button from "../../../components/Button";
import { aboutPage } from "../../../config/aboutPage";

export default function AboutCollaboration() {
    const content = aboutPage.collaboration;
    return <section id="partners-collaborations" className="about-section bg-white pb-16 lg:pb-24"><SectionContainer className="grid items-center gap-9 md:grid-cols-2 md:gap-14 lg:gap-24">
        <div data-service-reveal><p className="about-eyebrow">{content.label}</p><h2 className="mt-4 text-3xl leading-tight font-normal tracking-tight text-slate-700 lg:text-4xl">{content.title}</h2><p className="mt-6 text-sm leading-7 text-slate-600 lg:text-base lg:leading-8">{content.description}</p><p className="mt-4 text-sm leading-7 text-slate-500">{content.detail}</p><Button to={content.path} variant="footer" showArrow={false} className="mt-7 border-transparent bg-cta">{content.button}</Button></div><div data-service-reveal className="overflow-hidden"><img src={content.image} alt={content.alt} width="1000" height="1000" loading="lazy" decoding="async" className="aspect-square w-full object-cover" /></div>
    </SectionContainer></section>;
}
