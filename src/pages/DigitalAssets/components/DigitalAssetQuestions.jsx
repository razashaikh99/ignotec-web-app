import { Link } from "react-router-dom";
import { Plus, ArrowRight } from "lucide-react";
import SectionContainer from "../../../components/SectionContainer";
import { digitalAssetPages, digitalAssetLabels } from "../../../config/digitalAssetPages";

export default function DigitalAssetQuestions({ page, pages = digitalAssetPages, labels = digitalAssetLabels, basePath = "/digital-assets", navigationLabel = "Related digital assets" }) {
    const related = page.isOverview ? [] : pages.filter((asset) => asset.category === page.category && asset.slug !== page.slug);
    return <section className="border-y border-slate-100 bg-gray-50 py-14 lg:py-20"><SectionContainer className="max-w-5xl!">
        <h2 data-service-reveal className="mb-8 text-2xl font-normal tracking-tight text-slate-800 sm:text-3xl">{labels.faqTitle}</h2>
        {page.faqs.map((faq, index) => <details key={faq.question} open={index === 0} data-service-reveal className="group border-b border-slate-200 py-5 last:border-b-0"><summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-sm leading-7 font-medium text-slate-800 sm:text-base [&::-webkit-details-marker]:hidden"><span>{faq.question}</span><Plus aria-hidden="true" className="mt-1 size-5 shrink-0 text-purple-600 transition-transform group-open:rotate-45" /></summary><p className="mt-4 pr-6 text-sm leading-7 text-slate-600">{faq.answer}</p></details>)}
        {related.length > 0 && <nav aria-label={navigationLabel} className="mt-10"><h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">{labels.relatedTitle}</h3><ul className="mt-4 grid gap-3 sm:grid-cols-2">{related.map((asset) => <li key={asset.slug}><Link to={`${basePath}/${asset.slug}`} className="inline-flex items-center gap-2 text-sm leading-6 text-purple-700 hover:underline">{asset.name}<ArrowRight aria-hidden="true" className="size-3 shrink-0" /></Link></li>)}</ul></nav>}
    </SectionContainer></section>;
}
