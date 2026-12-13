import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionContainer from "../../../components/SectionContainer";
import { industryLabels } from "../../../config/industryPages";

export default function IndustryScenarios({ page }) {
    const [active, setActive] = useState(0);
    const item = page.scenarios[active];
    const move = (offset) => setActive((previous) => (previous + offset + page.scenarios.length) % page.scenarios.length);
    return <section aria-label={industryLabels.scenarios} aria-roledescription="carousel" className="bg-gray-100 py-14 lg:py-20"><SectionContainer>
        <div className="flex items-start justify-between gap-5"><div><h2 className="text-2xl font-medium tracking-tight text-slate-800 sm:text-3xl">{industryLabels.scenarios}</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">{industryLabels.scenarioDescription}</p></div><div className="flex shrink-0 gap-2"><button type="button" aria-label="Previous engagement idea" onClick={() => move(-1)} className="industry-arrow"><ArrowLeft aria-hidden="true" className="size-4" /></button><button type="button" aria-label="Next engagement idea" onClick={() => move(1)} className="industry-arrow"><ArrowRight aria-hidden="true" className="size-4" /></button></div></div>
        <div className="mt-8 grid overflow-hidden bg-white md:grid-cols-2"><div key={active} aria-live="polite" aria-atomic="true" className="service-feature-copy flex flex-col items-start p-6 sm:p-10 lg:p-14"><p className="text-[10px] font-medium uppercase tracking-widest text-purple-700">Illustrative engagement · 0{active + 1} / 0{page.scenarios.length}</p><h3 className="mt-5 text-2xl leading-tight font-medium text-slate-800 lg:text-3xl">{item.title}</h3><p className="mt-5 text-sm leading-7 text-slate-600">{item.description}</p><Link to={item.path} className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase text-purple-700 hover:underline">{industryLabels.capability}<ArrowRight aria-hidden="true" className="size-3" /></Link></div><img key={item.image + active} src={item.image} alt={item.alt} width="1000" height="900" loading="lazy" className="service-feature-image h-full max-h-[34rem] min-h-64 w-full object-cover" /></div>
    </SectionContainer></section>;
}
