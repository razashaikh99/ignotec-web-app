import SectionContainer from "../../../components/SectionContainer";
import { digitalAssetLabels } from "../../../config/digitalAssetPages";

export default function DigitalAssetProcess({ labels = digitalAssetLabels }) {
    return <section className="bg-gray-50 py-14 lg:py-20"><SectionContainer>
        <div data-service-reveal className="max-w-3xl"><h2 className="text-2xl font-normal tracking-tight text-slate-800 sm:text-3xl lg:text-4xl">{labels.processTitle}</h2><p className="mt-4 text-sm leading-7 text-slate-500">{labels.processDescription}</p></div>
        <ol data-service-reveal className="mt-9 grid gap-5 md:grid-cols-3">{labels.process.map((step, index) => <li key={step.title} className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8"><p className="text-xs font-medium tracking-widest text-purple-600">0{index + 1}</p><h3 className="mt-5 text-lg font-medium text-slate-800">{step.title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{step.description}</p></li>)}</ol>
    </SectionContainer></section>;
}
