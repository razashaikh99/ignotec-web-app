import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import SectionContainer from "../../../components/SectionContainer";
import { servicePages } from "../../../config/servicePages";
import { servicePageLabels } from "../../../config/servicePageShared";

export default function ServiceQuestions({ page }) {
    const related = page.isOverview ? [] : servicePages.filter((service) => service.group === page.group && service.slug !== page.slug);
    return <section aria-labelledby="service-questions-title" className="border-y border-slate-100 bg-[#fafafa] py-14 lg:py-20"><SectionContainer>
        <div className="mx-auto max-w-4xl"><h2 id="service-questions-title" data-service-reveal className="mb-8 text-2xl font-normal tracking-tight text-slate-800 sm:text-3xl">{servicePageLabels.faq}</h2>
            {page.faqs.map((faq, index) => <details key={faq.question} open={index === 0} data-service-reveal className="group border-b border-slate-200 py-5 last:border-b-0"><summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-sm leading-7 font-medium text-slate-800 sm:text-base [&::-webkit-details-marker]:hidden"><span>{faq.question}</span><Plus aria-hidden="true" className="mt-1 size-5 shrink-0 text-purple-600 transition-transform group-open:rotate-45" /></summary><p className="mt-4 max-w-3xl pr-6 text-sm leading-7 text-slate-600">{faq.answer}</p></details>)}
            {related.length > 0 && <nav aria-label="Related services" className="mt-9"><h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">Explore related services</h3><ul className="mt-4 grid gap-3 sm:grid-cols-2">{related.map((service) => <li key={service.slug}><Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm leading-6 text-purple-700 hover:underline">{service.name}<ArrowRight aria-hidden="true" className="size-3 shrink-0" /></Link></li>)}</ul></nav>}
        </div>
    </SectionContainer></section>;
}
