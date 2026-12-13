import { useRef } from "react";
import { ArrowLeft, ArrowRight, Users, Network, ShieldCheck, Compass } from "lucide-react";
import SectionContainer from "../../../components/SectionContainer";
import { deliveryPriorities, industryLabels } from "../../../config/industryPages";

const icons = { people: Users, connect: Network, shield: ShieldCheck, direction: Compass };
export default function IndustryPriorities() {
    const track = useRef(null);
    const move = (direction) => track.current.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    return <section className="bg-white pb-16 lg:pb-24"><SectionContainer>
        <div data-service-reveal className="mb-8 flex items-center justify-between gap-4"><h2 className="text-2xl font-normal tracking-tight text-slate-700 sm:text-3xl">{industryLabels.priorities}</h2><div className="flex gap-2"><button type="button" onClick={() => move(-1)} aria-label="Previous delivery priorities" className="industry-arrow"><ArrowLeft aria-hidden="true" className="size-4" /></button><button type="button" onClick={() => move(1)} aria-label="Next delivery priorities" className="industry-arrow"><ArrowRight aria-hidden="true" className="size-4" /></button></div></div>
        <ul ref={track} tabIndex={0} aria-label="Delivery priorities; scroll to explore" className="industry-priority-track flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 focus-visible:outline-2 focus-visible:outline-purple-600 lg:gap-6">{deliveryPriorities.map((item) => { const Icon = icons[item.icon]; return <li key={item.title} className="w-[78%] shrink-0 snap-start bg-slate-50 px-6 py-8 sm:w-[42%] lg:w-[calc((100%-4.5rem)/4)]"><Icon aria-hidden="true" strokeWidth={1.2} className="mx-auto size-12 text-purple-600" /><h3 className="mt-6 text-center text-base font-medium text-slate-800">{item.title}</h3><p className="mt-3 text-center text-sm leading-6 text-slate-500">{item.description}</p></li>; })}</ul>
    </SectionContainer></section>;
}
