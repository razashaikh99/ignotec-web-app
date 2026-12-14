import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionContainer from "../../../components/SectionContainer";
import { aboutPage } from "../../../config/aboutPage";

export default function AboutCards({ type }) {
    const track = useRef(null);
    const content = aboutPage[type];
    const dark = type === "team";
    const move = (direction) => track.current.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    return <section id={dark ? "leadership-team" : "portfolio"} className={`about-section py-16 lg:py-24 ${dark ? "bg-[#25293d] text-white" : "bg-white text-slate-700"}`}><SectionContainer>
        <div data-service-reveal className="flex items-end justify-between gap-6"><div className="max-w-3xl"><p className={`about-eyebrow ${dark ? "text-white/60!" : ""}`}>{content.label}</p><h2 className="mt-4 text-3xl leading-tight font-light tracking-tight sm:text-4xl lg:text-5xl">{content.title}</h2><p className={`mt-5 max-w-2xl text-sm leading-7 lg:text-base ${dark ? "text-white/70" : "text-slate-500"}`}>{content.description}</p></div><div className="flex shrink-0 gap-2"><button type="button" aria-label={content.previous} onClick={() => move(-1)} className="industry-arrow"><ArrowLeft aria-hidden="true" className="size-4" /></button><button type="button" aria-label={content.next} onClick={() => move(1)} className="industry-arrow"><ArrowRight aria-hidden="true" className="size-4" /></button></div></div>
        <ul ref={track} tabIndex={0} aria-label={content.label} className="about-card-track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 focus-visible:outline-2 focus-visible:outline-purple-500 lg:mt-14 lg:gap-7">{content.cards.map((card) => <li key={card.title} className="w-[85%] shrink-0 snap-start sm:w-[47%] lg:w-[calc((100%-3.5rem)/3)]"><Link to={card.path} className="group block overflow-hidden bg-slate-100"><img src={card.image} alt={card.alt} width="800" height="850" loading="lazy" decoding="async" className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none ${dark ? "aspect-[5/4]" : "aspect-[4/3]"}`} /></Link><p className={`mt-5 text-[10px] uppercase tracking-widest ${dark ? "text-white/60" : "text-purple-700"}`}>{card.category || card.role}</p><h3 className="mt-3 text-xl leading-snug font-medium lg:text-2xl"><Link to={card.path} className={dark ? "hover:text-purple-200" : "hover:text-purple-700"}>{card.title}</Link></h3><p className={`mt-3 text-sm leading-7 ${dark ? "text-white/70" : "text-slate-500"}`}>{card.description}</p><Link to={card.path} aria-label={`Explore ${card.title}`} className={`mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase ${dark ? "text-white" : "text-purple-700"}`}>Explore<ArrowRight aria-hidden="true" className="size-3" /></Link></li>)}</ul>
    </SectionContainer></section>;
}
