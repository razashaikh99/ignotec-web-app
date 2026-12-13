import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import SectionContainer from "../../../components/SectionContainer";
import useFeaturedInsights from "../../Services/components/ServiceFeaturedInsights/index.function";
import { industryLabels } from "../../../config/industryPages";

export default function IndustryApproach({ page }) {
    const { sectionRef, active, setActive, setHovered, setFocused, stopped, setStopped } = useFeaturedInsights(page.approach.length);
    const item = page.approach[active];
    const move = (offset) => setActive((current) => (current + offset + page.approach.length) % page.approach.length);
    return <section ref={sectionRef} aria-label={industryLabels.approach} aria-roledescription="carousel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }} className="relative isolate overflow-hidden bg-[#260c3e] py-14 text-white lg:py-20">
        <img src="/images/services/approach-geometry.webp" alt="" width="1920" height="900" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover opacity-60" /><div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-950/55 to-fuchsia-950/40" />
        <SectionContainer>
            <div className="mb-8 flex items-center justify-between gap-4"><h2 className="text-xs font-medium uppercase tracking-widest text-white/75">{industryLabels.approach}</h2><div className="flex gap-2"><button type="button" aria-label="Previous approach" onClick={() => move(-1)} className="industry-arrow border-white/40! bg-white/10! text-white!"><ArrowLeft aria-hidden="true" className="size-4" /></button><button type="button" aria-label="Next approach" onClick={() => move(1)} className="industry-arrow border-white/40! bg-white/10! text-white!"><ArrowRight aria-hidden="true" className="size-4" /></button><button type="button" aria-label={stopped ? "Resume approach rotation" : "Pause approach rotation"} aria-pressed={stopped} onClick={() => setStopped((previous) => !previous)} className="industry-arrow border-white/40! bg-white/10! text-white!">{stopped ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}</button></div></div>
            <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
                <div key={item.image + active} className="service-feature-copy"><img src={item.image} alt={item.alt} width="900" height="680" loading="lazy" className="aspect-[4/3] w-full object-cover" /><p className="mt-5 text-[10px] font-medium uppercase tracking-widest text-white/65">0{active + 1} / 0{page.approach.length} — {item.label}</p><h3 className="mt-3 text-2xl leading-snug font-normal lg:text-3xl">{item.title}</h3><Link to="/contact" className="mt-5 inline-flex items-center gap-2 bg-white px-5 py-3 text-xs font-medium uppercase text-slate-900 hover:bg-purple-50">{industryLabels.approachContact}<ArrowRight aria-hidden="true" className="size-3" /></Link></div>
                <div><Quote aria-hidden="true" className="mb-6 size-14 fill-white" strokeWidth={0.5} /><p key={active} className="service-feature-copy text-lg leading-9 font-light lg:text-2xl lg:leading-10">{item.text}</p><p className="mt-8 border-t border-white/20 pt-5 text-xs uppercase tracking-widest text-white/70">Ignotec · {page.name}</p></div>
            </div>
            <div aria-label="Choose delivery stage" className="mt-9 flex justify-center gap-3">{page.approach.map((stage, index) => <button key={stage.label} type="button" onClick={() => setActive(index)} aria-label={`View ${stage.label.toLowerCase()} stage`} aria-pressed={index === active} className="flex size-7 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"><span aria-hidden="true" className={`h-1 rounded-full transition-all ${index === active ? "w-7 bg-white" : "w-3 bg-white/40"}`} /></button>)}</div>
        </SectionContainer>
    </section>;
}
