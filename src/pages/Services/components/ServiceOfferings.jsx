import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionContainer from "../../../components/SectionContainer";
import { servicePageLabels } from "../../../config/servicePageShared";

export default function ServiceOfferings({ page }) {
    return <section aria-labelledby="service-offerings-title" className="bg-white pb-16 lg:pb-28"><SectionContainer>
        <div className="grid gap-10 md:grid-cols-2 md:gap-0">
            <div className="md:pr-12 lg:pr-24"><div data-service-reveal className="md:sticky md:top-12">
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 sm:text-xs">{servicePageLabels.offerings}</p>
                <h2 id="service-offerings-title" className="mt-3 text-3xl leading-tight font-normal tracking-tight text-slate-900 lg:text-[2.75rem]"><span className="bg-gradient-to-r from-sky-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">{page.offeringTitle.split(" ")[0]}</span>{" "}{page.offeringTitle.split(" ").slice(1).join(" ")}</h2>
                <p className="mt-6 text-sm leading-7 text-slate-600 lg:text-base">{page.offeringDescription}</p>
                <Link to={servicePageLabels.contactPath} className="mt-7 inline-flex items-center gap-2 text-xs font-medium uppercase text-purple-700 hover:underline focus-visible:outline-2 focus-visible:outline-purple-600">{servicePageLabels.contactLabel}<ArrowRight aria-hidden="true" className="size-3.5" /></Link>
            </div></div>
            <div className="border-l border-slate-100">{page.offerings.map((offering, index) => <article key={offering.title} data-service-reveal className="border-b border-slate-100 px-6 py-7 first:pt-0 last:border-b-0 md:px-10 md:py-10 md:first:pt-3 lg:px-12">
                <p className="mb-3 text-[10px] tracking-widest text-slate-400">{String(index + 1).padStart(2, "0")}</p><h3 className="text-lg font-medium text-slate-800 lg:text-xl">{offering.title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{offering.description}</p>
                {offering.links && <ul className="mt-4 space-y-3">{offering.links.map((link) => <li key={link.path}><Link to={link.path} className="inline-flex items-center gap-2 text-sm text-purple-700 hover:underline">{link.title}<ArrowRight aria-hidden="true" className="size-3" /></Link></li>)}</ul>}
            </article>)}</div>
        </div>
    </SectionContainer></section>;
}
