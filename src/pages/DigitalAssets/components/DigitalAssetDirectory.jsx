import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionContainer from "../../../components/SectionContainer";
import { digitalAssetsMenuGroups } from "../../../config/digitalAssetsMenu";
import { digitalAssetPages, digitalAssetLabels } from "../../../config/digitalAssetPages";

export default function DigitalAssetDirectory({ groups = digitalAssetsMenuGroups, pages = digitalAssetPages, labels = digitalAssetLabels, basePath = "/digital-assets", directoryId = "digital-asset-directory-title" }) {
    return <section aria-labelledby={directoryId} className="bg-gray-50 py-16 lg:py-24"><SectionContainer>
        <h2 id={directoryId} data-service-reveal className="text-3xl font-normal tracking-tight text-slate-800 lg:text-4xl">{labels.directoryTitle}</h2><p data-service-reveal className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">{labels.directoryDescription}</p>
        {groups.map((group) => <div key={group.title} className="mt-12"><h3 className="border-b border-slate-200 pb-4 text-xl font-medium text-slate-800">{group.title}</h3><ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{group.items.map(([name, destination]) => { const slug = destination.split("/").pop(); const page = pages.find((asset) => asset.slug === slug); const path = destination.startsWith("/") ? destination : `${basePath}/${slug}`; return <li key={slug} data-service-reveal className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 pb-6"><Link to={path} className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-purple-600"><div className="overflow-hidden rounded-xl"><img src={page.introImage} alt={page.introAlt} width="1600" height="1000" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none" /></div><h4 className="mt-5 px-2 text-lg font-medium text-slate-800 group-hover:text-purple-700">{name}</h4><p className="mt-3 line-clamp-3 px-2 text-sm leading-6 text-slate-500">{page.summary}</p><span className="mt-5 inline-flex items-center gap-2 px-2 text-xs font-medium uppercase text-purple-700">Explore category<ArrowRight aria-hidden="true" className="size-3" /></span></Link></li>; })}</ul></div>)}
    </SectionContainer></section>;
}
