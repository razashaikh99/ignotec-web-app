import SectionContainer from "../../../components/SectionContainer";
import { aboutPage } from "../../../config/aboutPage";

export default function AboutPurpose() {
    const { mission, approach } = aboutPage;
    return <>
        <section id="mission-vision" className="about-section bg-[#25293d] py-16 text-white lg:py-24"><SectionContainer>
            <div data-service-reveal className="max-w-3xl"><p className="about-eyebrow text-white/60!">{mission.label}</p><h2 className="mt-4 text-3xl leading-tight font-light tracking-tight sm:text-4xl lg:text-5xl">{mission.heading}</h2></div>
            <div data-service-reveal className="mt-10 grid gap-8 md:grid-cols-2 md:gap-16"><div><h3 className="text-xl font-medium">{mission.missionTitle}</h3><p className="mt-4 max-w-xl text-sm leading-7 text-white/75 lg:text-base lg:leading-8">{mission.mission}</p></div><div><h3 className="text-xl font-medium">{mission.visionTitle}</h3><p className="mt-4 max-w-xl text-sm leading-7 text-white/75 lg:text-base lg:leading-8">{mission.vision}</p></div></div>
            <div className="mt-14 border-t border-white/15 pt-9 lg:mt-20"><p className="about-eyebrow text-white/60!">{mission.valuesLabel}</p><div data-service-reveal className="mt-7 grid gap-7 md:grid-cols-3 md:gap-0">{mission.values.map((value) => <article key={value.title} className="border-white/15 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0"><h3 className="text-lg font-medium">{value.title}</h3><p className="mt-3 max-w-sm text-sm leading-7 text-white/70">{value.description}</p></article>)}</div></div>
        </SectionContainer></section>
        <section id="our-approach" className="about-section relative isolate overflow-hidden bg-slate-950 py-16 text-white lg:py-24">
            <img src={approach.image} alt="" width="1600" height="1000" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" /><div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#061c30]/80" />
            <SectionContainer><div data-service-reveal className="mx-auto max-w-4xl text-center"><p className="about-eyebrow text-white/65!">{approach.label}</p><h2 className="mt-5 text-2xl leading-snug font-light sm:text-3xl lg:text-4xl">{approach.title}</h2></div><div data-service-reveal className="mt-16 grid gap-10 text-center md:grid-cols-3 md:gap-12 lg:mt-24">{approach.stages.map((stage, index) => <article key={stage.title}><p className="text-[10px] tracking-widest text-white/50">0{index + 1}</p><h3 className="mt-3 text-3xl font-light sm:text-4xl">{stage.title}</h3><p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-white/80">{stage.description}</p></article>)}</div></SectionContainer>
        </section>
    </>;
}
