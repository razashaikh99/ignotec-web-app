import SectionContainer from "../../../components/SectionContainer";

export default function IndustryIntro({ page }) {
    return <section className="bg-white pb-16 lg:pb-28"><SectionContainer className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-24">
        <div data-service-reveal><h2 className="text-2xl leading-tight font-normal tracking-tight text-slate-700 sm:text-3xl lg:text-[2.5rem]">{page.introTitle}</h2><p className="mt-6 text-sm leading-7 text-slate-600 lg:text-base lg:leading-8">{page.summary}</p></div>
        <div data-service-reveal className="overflow-hidden"><img src={page.introImage} alt={page.introAlt} width="1000" height="1000" loading="lazy" decoding="async" className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-[1.025] motion-reduce:transform-none" /></div>
    </SectionContainer></section>;
}
