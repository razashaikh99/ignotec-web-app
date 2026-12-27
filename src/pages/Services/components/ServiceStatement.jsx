import { Quote } from "lucide-react";
import SectionContainer from "../../../components/SectionContainer";
import { serviceImages, serviceGroups, servicePageLabels } from "../../../config/servicePageShared";

export default function ServiceStatement({ page, statement }) {
    return <section aria-label="The Ignotec approach" className="relative isolate overflow-hidden bg-slate-950 py-20 text-white sm:py-24 lg:py-32">
        <img src={serviceImages.statement} alt="" width="1920" height="1080" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" /><div aria-hidden="true" className="absolute inset-0 -z-10 bg-slate-950/25" />
        <SectionContainer><div data-service-reveal className="mx-auto max-w-5xl"><Quote aria-hidden="true" className="mb-7 size-14 rotate-180 fill-white text-white sm:size-18" strokeWidth={0.7} /><p className="text-xl leading-relaxed font-light sm:text-2xl sm:leading-relaxed lg:text-3xl lg:leading-relaxed">{statement || serviceGroups[page.group].statement}</p><p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-white/70">{servicePageLabels.statement}</p></div></SectionContainer>
    </section>;
}
