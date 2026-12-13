import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play } from "lucide-react";
import SectionContainer from "../../../../components/SectionContainer";
import useFeaturedInsights from "./index.function";

export default function ServiceFeaturedInsights({ insights }) {
    const { id, sectionRef, active, setActive, setHovered, setFocused, stopped, setStopped, paused, handleKeys } = useFeaturedInsights(insights.length);
    const selected = insights[active];
    return <section ref={sectionRef} aria-label="Featured service insights" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }} className="relative isolate flex min-h-[34rem] flex-col overflow-hidden bg-slate-950 text-white md:min-h-[40rem] lg:min-h-[76svh]">
        <img key={selected.image} src={selected.image} alt="" width="1600" height="1000" loading="lazy" decoding="async" className="service-feature-image absolute inset-0 -z-20 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/85 via-black/30 to-black/90" />
        <SectionContainer className="flex w-full flex-1 flex-col pt-8 pb-12 md:pt-11 md:pb-16 lg:pb-20">
            <div role="tablist" aria-label="Featured insights" className="grid grid-cols-3 gap-4 md:gap-10">{insights.map((insight, index) => <button key={insight.slug} type="button" role="tab" id={`${id}-tab-${index}`} aria-selected={active === index} aria-controls={`${id}-panel-${index}`} tabIndex={active === index ? 0 : -1} onKeyDown={(event) => handleKeys(event, index)} onClick={() => setActive(index)} className={`relative min-w-0 cursor-pointer border-t px-0 pt-4 pb-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${active === index ? "border-white/80 text-white" : "border-white/25 text-white/50 hover:text-white/90"}`}>
                {active === index && <span key={active} aria-hidden="true" className="service-highlight-progress absolute -top-px left-0 h-px bg-sky-400" style={{ animationPlayState: paused ? "paused" : "running" }} />}
                <span className="block text-[9px] font-medium uppercase tracking-widest sm:text-[11px]">0{index + 1}. Guide</span><span className="mt-3 block text-[11px] leading-5 md:text-sm">{insight.topic}</span>
            </button>)}</div>
            <div className="mt-auto pt-24">{insights.map((insight, index) => <div key={insight.slug} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} tabIndex={0} className="max-w-4xl focus-visible:outline-2 focus-visible:outline-white">
                {active === index && <div key={active} className="service-feature-copy"><h2 className="text-3xl leading-tight font-light tracking-tight md:text-4xl lg:text-5xl">{insight.title}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-base">{insight.excerpt}</p><Link to={insight.path} className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide hover:underline focus-visible:outline-2 focus-visible:outline-white">Read more<ArrowRight aria-hidden="true" className="size-4" /></Link></div>}
            </div>)}</div>
            <button type="button" onClick={() => setStopped((previous) => !previous)} aria-label={stopped ? "Resume highlight rotation" : "Pause highlight rotation"} aria-pressed={stopped} className="absolute right-5 bottom-5 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/20 hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-white">{stopped ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}</button>
        </SectionContainer>
    </section>;
}
