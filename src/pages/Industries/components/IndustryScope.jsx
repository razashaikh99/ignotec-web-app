import SectionContainer from "../../../components/SectionContainer";
import { industryScope, industryLabels } from "../../../config/industryPages";

export default function IndustryScope({ page }) {
    return <section className="relative isolate overflow-hidden bg-slate-950 py-16 text-white lg:py-24">
        <img src={page.scopeImage} alt="" width="1600" height="900" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" /><div aria-hidden="true" className="absolute inset-0 -z-10 bg-slate-950/80" />
        <SectionContainer><h2 data-service-reveal className="mx-auto max-w-4xl text-center text-2xl leading-snug font-light sm:text-3xl lg:text-4xl">{industryLabels.scope}</h2><p data-service-reveal className="mx-auto mt-5 max-w-2xl text-center text-sm leading-7 text-white/70">{industryLabels.scopeDescription}</p><dl data-service-reveal className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">{industryScope.map((item) => <div key={item.label} className="text-center"><dt className="text-4xl font-light sm:text-5xl lg:text-6xl">{item.value}</dt><dd className="mx-auto mt-4 max-w-48 text-xs leading-6 text-white/75 sm:text-sm">{item.label}</dd></div>)}</dl></SectionContainer>
    </section>;
}
