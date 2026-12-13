import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionContainer from "../../../components/SectionContainer";
import { servicePageLabels } from "../../../config/servicePageShared";

export default function ServiceInsights({ insights }) {
    return <section aria-labelledby="related-insights-title" className="bg-white py-16 lg:py-24"><SectionContainer>
        <h2 data-service-reveal id="related-insights-title" className="mx-auto max-w-3xl text-center text-2xl leading-snug font-normal tracking-tight text-slate-700 sm:text-3xl lg:text-4xl">{servicePageLabels.insights}</h2>
        <div className="mt-10 grid gap-9 sm:grid-cols-3 sm:gap-6 lg:mt-14">{insights.map((insight) => <article key={insight.slug} data-service-reveal className="group min-w-0">
            <Link to={insight.path} aria-label={insight.title} className="block overflow-hidden"><img src={insight.image} alt={insight.title} width="600" height="720" loading="lazy" decoding="async" className="aspect-[4/5] max-h-[30rem] w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none" /></Link>
            <p className="mt-4 inline-block border border-slate-200 px-1.5 py-0.5 text-[10px] uppercase text-slate-600">Guide</p><h3 className="mt-2 text-base leading-7 font-medium text-slate-800 lg:text-xl"><Link to={insight.path} className="hover:text-purple-700">{insight.title}</Link></h3><Link to={insight.path} className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium uppercase text-purple-700 hover:underline">Read more<ArrowRight aria-hidden="true" className="size-3" /></Link>
        </article>)}</div>
    </SectionContainer></section>;
}
