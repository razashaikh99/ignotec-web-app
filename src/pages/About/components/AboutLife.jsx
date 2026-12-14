import SectionContainer from "../../../components/SectionContainer";
import Button from "../../../components/Button";
import { aboutPage } from "../../../config/aboutPage";

export default function AboutLife() {
    const content = aboutPage.life;
    return <section id="life-at-ignotec" className="about-section overflow-hidden bg-white py-16 lg:py-24"><SectionContainer>
        <div data-service-reveal className="mx-auto max-w-3xl text-center"><p className="about-eyebrow">{content.label}</p><h2 className="mt-4 text-2xl leading-snug font-normal tracking-tight text-slate-700 sm:text-3xl lg:text-4xl">{content.title}</h2><p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">{content.description}</p><Button to={content.path} variant="footer" showArrow={false} className="mt-6 border-transparent bg-cta">{content.button}</Button></div>
        <div data-service-reveal className="about-life-mosaic relative mt-12 grid grid-cols-3 items-end gap-3 sm:grid-cols-5 lg:gap-5">{content.images.map((image, index) => <img key={image.src} src={image.src} alt={image.alt} width="500" height="700" loading="lazy" decoding="async" className={`w-full object-cover ${index > 2 ? "hidden sm:block" : ""} ${index % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/5]"}`} />)}<div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white to-transparent" /></div><p className="mt-3 text-center text-[11px] text-slate-400">{content.imageNote}</p>
    </SectionContainer></section>;
}
