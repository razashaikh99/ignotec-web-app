import SectionContainer from "../../../components/SectionContainer";
import Button from "../../../components/Button";
import { servicePageLabels } from "../../../config/servicePageShared";

export default function ServiceHero({ page }) {
    return <section className="service-page-hero relative isolate overflow-hidden bg-white">
        <div className="service-hero-band absolute inset-x-0 top-0 bg-black"><img src={page.heroImage} alt="" width="1920" height="534" fetchPriority="high" decoding="async" className="size-full object-cover object-top" /></div>
        <SectionContainer className="relative w-full">
            <p className="service-hero-eyebrow text-[10px] font-medium uppercase tracking-[0.14em] text-white sm:text-xs">{page.name}</p>
            <h1 className="service-hero-title mt-5 font-light tracking-tight text-white mix-blend-difference"><span className="sr-only">{page.name}: </span>{page.heroLines.map((line) => <span key={line} className="block">{line}</span>)}</h1>
            <Button to={servicePageLabels.contactPath} variant="footer" showArrow={false} className="service-hero-button mt-7 border-transparent bg-cta focus-visible:outline-purple-700">{servicePageLabels.contactLabel}</Button>
        </SectionContainer>
    </section>;
}
