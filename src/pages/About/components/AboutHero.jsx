import { Link } from "react-router-dom";
import SectionContainer from "../../../components/SectionContainer";
import Button from "../../../components/Button";
import { aboutPage, aboutSections } from "../../../config/aboutPage";

export default function AboutHero() {
    return <section className="about-hero relative isolate overflow-hidden bg-white">
        <div aria-hidden="true" className="about-hero-band absolute inset-x-0 top-0 -z-10 bg-[#25293d]" />
        <SectionContainer className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-14">
            <div><p className="service-hero-eyebrow text-[10px] font-medium tracking-[0.16em] text-white sm:text-xs">{aboutPage.hero.label}</p><h1 className="about-hero-title service-hero-title mt-6 font-light tracking-tight text-white mix-blend-difference">{aboutPage.hero.lines.map((line) => <span key={line} className="block">{line}</span>)}</h1><Button to={aboutPage.hero.path} variant="footer" showArrow={false} className="service-hero-button mt-7 border-transparent bg-cta">{aboutPage.hero.button}</Button></div>
            <nav aria-label="About page sections" className="about-section-navigation self-start lg:pt-6"><p className="text-[10px] uppercase tracking-widest text-slate-500 lg:text-white/50">{aboutPage.hero.navigationLabel}</p><ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 lg:flex-col lg:gap-y-2.5">{aboutSections.map((section) => <li key={section.id}><Link to={`/about#${section.id}`} className="text-xs leading-5 text-slate-700 transition-colors hover:text-purple-600 focus-visible:outline-2 focus-visible:outline-purple-500 lg:text-white/85 lg:hover:text-white">{section.label}</Link></li>)}</ul></nav>
        </SectionContainer>
    </section>;
}
