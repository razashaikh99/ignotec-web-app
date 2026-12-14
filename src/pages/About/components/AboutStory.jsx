import SectionContainer from "../../../components/SectionContainer";
import { aboutPage } from "../../../config/aboutPage";

function PossibilityIllustration() {
    return <svg viewBox="0 0 400 410" role="img" aria-label={aboutPage.who.illustrationLabel} className="about-balloon mx-auto w-full max-w-80 text-[#696a85]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M328 62c-4-18-28-24-40-10-16-8-33 3-32 17-18-1-27 19-15 29h87c21-1 24-26 8-31-2-2-5-4-8-5Z" />
        <path d="M176 337c-12-41-94-90-94-164 0-57 43-100 100-100s100 43 100 100c0 74-82 123-94 164Z" />
        <path d="M182 73c-86 14-94 124-40 199l34 65M182 73c-51 29-49 139-19 210l17 54M182 73c-17 45-15 180 0 264M182 73c17 45 15 180 0 264M182 73c51 29 49 139 19 210l-17 54M182 73c86 14 94 124 40 199l-34 65" />
        <path d="m172 337 5 25m15-25-5 25M166 362h33l-4 23h-25Zm3 7h27M82 173c55 20 145 20 200 0" />
        <circle cx="62" cy="75" r="3" /><path d="M319 260v14m-7-7h14M53 261v10m-5-5h10" /><path strokeDasharray="3 7" opacity=".5" d="M57 319c-50-45-18-111 17-107M308 203c50-30 71-11 61 17-10 27-39 17-33 2" />
    </svg>;
}
export default function AboutStory() {
    const { who } = aboutPage;
    return <section id="who-we-are" className="about-section bg-white pb-16 lg:pb-24"><SectionContainer className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14 lg:gap-24">
        <div data-service-reveal><p className="about-eyebrow">{who.label}</p><h2 className="mt-4 text-2xl leading-snug font-normal tracking-tight text-slate-700 sm:text-3xl lg:text-4xl">{who.title}</h2><p className="mt-6 text-base leading-8 text-slate-600 lg:text-lg">{who.description}</p><p className="mt-5 text-sm leading-7 text-slate-500 lg:text-base lg:leading-8">{who.detail}</p></div><div data-service-reveal><PossibilityIllustration /></div>
    </SectionContainer></section>;
}
