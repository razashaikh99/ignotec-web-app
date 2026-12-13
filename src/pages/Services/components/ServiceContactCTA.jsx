import Button from "../../../components/Button";
import SectionContainer from "../../../components/SectionContainer";
import { servicePageLabels } from "../../../config/servicePageShared";

export default function ServiceContactCTA() {
    return <section className="bg-white py-20 text-center lg:py-28"><SectionContainer>
        <div data-service-reveal><h2 className="text-3xl font-normal tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">{servicePageLabels.ctaTitle}</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">{servicePageLabels.ctaDescription}</p><Button to={servicePageLabels.contactPath} variant="footer" showArrow={false} className="mt-7 border-transparent bg-cta">{servicePageLabels.ctaLabel}</Button></div>
    </SectionContainer></section>;
}
